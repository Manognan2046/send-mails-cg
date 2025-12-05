import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";
import fs from "fs";
import EmlParser from "eml-parser";
import cors from "cors";

dotenv.config({ quiet: true });

const app = express();
app.use(express.json());

// CORS configuration for separate frontend/backend deployment
const corsOptions = {
  origin: process.env.FRONTEND_URL || "*",
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Only serve static files if dist folder exists (for local development)
const distPath = path.join(__dirname, "dist");
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
}

// Validate required environment variables
const requiredEnvVars = [
  "GOOGLE_SHEET_ID",
  "GOOGLE_SERVICE_ACCOUNT_JSON",
  "SENDER",
  "GOOGLE_APP_PASSWORD",
];

const missingEnvVars = requiredEnvVars.filter(
  (varName) => !process.env[varName]
);

if (missingEnvVars.length > 0) {
  console.error("Missing required environment variables:");
  missingEnvVars.forEach((varName) => console.error(`   - ${varName}`));
  console.error(
    "\nPlease set these environment variables in Railway dashboard."
  );
  process.exit(1);
}

const SHEET_ID = process.env.GOOGLE_SHEET_ID;
let creds;
try {
  creds = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
} catch (error) {
  console.error("Failed to parse GOOGLE_SERVICE_ACCOUNT_JSON");
  console.error("Make sure it is valid JSON without line breaks");
  process.exit(1);
}

const auth = new JWT({
  email: creds.client_email,
  key: creds.private_key,
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const doc = new GoogleSpreadsheet(SHEET_ID, auth);

app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

app.get("/api/getmails", async (req, res) => {
  try {
    await doc.loadInfo();

    const sheet = doc.sheetsByIndex[0];
    await sheet.loadHeaderRow(); // Load headers to access them
    const rows = await sheet.getRows();

    const unsent = [];
    const sent = [];

    rows.forEach((row, index) => {
      // Use _rawData to access columns by index to avoid header name issues
      const email = row.get("Email")?.trim();
      if (!email) return;

      const mailSent = row.get("Mail sent");
      const payment = row.get("Payment Status");
      const phone = row.get("Phone")?.trim();

      if (mailSent === "yes") {
        sent.push({
          row: index + 2,
          email,
          phone,
        });
        return;
      }

      // Unsent emails
      unsent.push({
        row: index + 2,
        email,
        payment, // needed for frontend split
        phone,
      });
    });

    res.json({ unsent, sent });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/api/verify", async (req, res) => {
  try {
    const { row } = req.body;

    await doc.loadInfo();
    const sheet = doc.sheetsByIndex[0];
    const rows = await sheet.getRows();

    const targetRow = rows[row - 2];
    if (!targetRow) {
      return res.json({ message: "Row not found" });
    }

    targetRow.set("Payment Status", "verified");
    await targetRow.save();

    res.json({ message: `Payment verified for row ${row}` });
  } catch (err) {
    console.error(err);
    res.json({ message: "Error verifying payment" });
  }
});

app.post("/api/sendmails", async (req, res) => {
  try {
    await doc.loadInfo();
    const sheet = doc.sheetsByIndex[0];
    const rows = await sheet.getRows();

    console.log("Total rows in sheet:", rows.length);

    // Prepare lists
    const results = [];

    rows.forEach((row, index) => {
      const email = row.get("Email")?.trim();
      if (!email) return;

      const payment = row.get("Payment Status");
      const sent = row.get("Mail sent");

      console.log(
        `Row ${index + 2}: email=${email}, payment=${payment}, sent=${sent}`
      );

      // Send to VERIFIED emails that are either not sent yet or failed previously
      if (payment === "verified" && sent !== "yes" && sent !== "yes ") {
        results.push({
          email,
          rowIndex: index, // index in rows[]
        });
      }
    });

    console.log("Emails to send:", results.length);

    if (results.length === 0) {
      return res.json({ message: "No pending mails to send." });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SENDER,
        pass: process.env.GOOGLE_APP_PASSWORD,
      },
    });

    // Verify transporter configuration
    await transporter.verify();
    console.log("SMTP connection verified");

    const eml = fs.readFileSync("mail.eml");
    const parsed = await new EmlParser(eml).parseEml();

    console.log("Email subject:", parsed.subject);

    const sentMails = [];
    const failedMails = [];

    for (const r of results) {
      try {
        await transporter.sendMail({
          from: parsed.from.text,
          to: r.email,
          subject: parsed.subject,
          html: parsed.html || parsed.text,
          attachments: parsed.attachments,
        });

        console.log("Sent:", r.email);

        rows[r.rowIndex].set("Mail sent", "yes");
        await rows[r.rowIndex].save();

        sentMails.push(r.email);
      } catch (err) {
        console.error("Fail:", r.email, err.message);

        rows[r.rowIndex].set("Mail sent", "failed");
        await rows[r.rowIndex].save();

        failedMails.push(r.email);
      }
    }

    res.json({
      message: "Mail processing completed.",
      sent: sentMails,
      failed: failedMails,
    });
  } catch (err) {
    console.error("Error in /api/sendmails:", err);
    res
      .status(500)
      .json({ message: "Error sending mails", error: err.message });
  }
});

// Serve React app for all other routes (only if dist exists)
app.get("*", (req, res) => {
  const indexPath = path.join(__dirname, "dist", "index.html");
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).json({
      error: "Not found",
      message:
        "API endpoints available: /api/health, /api/getmails, /api/verify, /api/sendmails",
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
