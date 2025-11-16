
import dotenv from "dotenv";
import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";

dotenv.config({ quiet: true });

console.log("\n🔍 Verifying Email Campaign Setup...\n");

const errors = [];
const warnings = [];

// Check environment variables
console.log("📋 Checking Environment Variables:");

if (!process.env.GOOGLE_SHEET_ID) {
  errors.push("❌ GOOGLE_SHEET_ID is not set");
} else {
  console.log("✅ GOOGLE_SHEET_ID is set");
}

if (!process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
  errors.push("❌ GOOGLE_SERVICE_ACCOUNT_JSON is not set");
} else {
  try {
    const creds = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    console.log("✅ GOOGLE_SERVICE_ACCOUNT_JSON is valid JSON");
    console.log(`   Service Account: ${creds.client_email}`);
  } catch (e) {
    errors.push("❌ GOOGLE_SERVICE_ACCOUNT_JSON is not valid JSON");
  }
}

if (!process.env.SENDER) {
  errors.push("❌ SENDER is not set");
} else {
  console.log(`✅ SENDER is set: ${process.env.SENDER}`);
}

if (!process.env.GOOGLE_APP_PASSWORD) {
  errors.push("❌ GOOGLE_APP_PASSWORD is not set");
} else {
  const len = process.env.GOOGLE_APP_PASSWORD.length;
  console.log(`✅ GOOGLE_APP_PASSWORD is set (${len} characters)`);
  if (len !== 16) {
    warnings.push(
      `⚠️  GOOGLE_APP_PASSWORD should be 16 characters (currently ${len})`
    );
  }
}

if (!process.env.PORT) {
  warnings.push("⚠️  PORT is not set, will default to 3000");
} else {
  console.log(`✅ PORT is set: ${process.env.PORT}`);
}

// Test Google Sheets connection
console.log("\n📊 Testing Google Sheets Connection:");

if (process.env.GOOGLE_SHEET_ID && process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
  try {
    const creds = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    const auth = new JWT({
      email: creds.client_email,
      key: creds.private_key,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID, auth);

    try {
      await doc.loadInfo();
      console.log(`✅ Successfully connected to Google Sheet`);
      console.log(`   Title: ${doc.title}`);
      console.log(
        `   Sheets: ${doc.sheetsByIndex.map((s) => s.title).join(", ")}`
      );

      const sheet = doc.sheetsByIndex[0];
      const rows = await sheet.getRows();
      console.log(`   Rows: ${rows.length}`);

      // Check for required columns
      const headers = sheet.headerValues;
      const requiredHeaders = ["Email", "Payment Status", "Mail sent"];
      const missingHeaders = requiredHeaders.filter(
        (h) => !headers.includes(h)
      );

      if (missingHeaders.length > 0) {
        warnings.push(
          `⚠️  Missing columns in sheet: ${missingHeaders.join(", ")}`
        );
      } else {
        console.log(`✅ All required columns present`);
      }
    } catch (e) {
      errors.push(`❌ Failed to access Google Sheet: ${e.message}`);
      errors.push(
        "   Make sure the sheet is shared with your service account email"
      );
    }
  } catch (e) {
    errors.push(`❌ Error testing Google Sheets: ${e.message}`);
  }
}

// Summary
console.log("\n" + "=".repeat(60));
console.log("📝 Setup Verification Summary:");
console.log("=".repeat(60));

if (errors.length === 0 && warnings.length === 0) {
  console.log("\n✨ Perfect! Your setup is complete and ready to use!\n");
  console.log("🚀 Next steps:");
  console.log("   1. Run 'npm run dev' in one terminal");
  console.log("   2. Run 'npm run server:dev' in another terminal");
  console.log("   3. Visit http://localhost:8080\n");
} else {
  if (errors.length > 0) {
    console.log("\n❌ Errors found (must fix):");
    errors.forEach((err) => console.log(`   ${err}`));
  }

  if (warnings.length > 0) {
    console.log("\n⚠️  Warnings (should review):");
    warnings.forEach((warn) => console.log(`   ${warn}`));
  }

  console.log("\n📖 See SETUP.md for detailed configuration instructions\n");
  process.exit(1);
}
