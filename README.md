# Email Campaign Dashboard

A full-stack email campaign management system built with React, Vite, Express, and Google Sheets integration.

## Features

- 📧 Send bulk verification emails via Gmail
- 📊 Google Sheets integration for email list management
- 💳 Payment verification workflow
- 🎨 Modern UI with Shadcn/UI components
- 🔄 Real-time email status tracking
- ✅ Email validation
- 📱 Responsive design

## Tech Stack

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Shadcn/UI
- React Query

### Backend

- Node.js
- Express
- Nodemailer
- Google Sheets API
- EML Parser

## Prerequisites

Before you begin, ensure you have the following:

- Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- A Google Cloud Project with Sheets API enabled
- A Google Service Account with credentials
- Gmail account with App Password enabled

## Setup Instructions

### 1. Clone the repository

```sh
git clone <YOUR_GIT_URL>
cd send-mails-cg
```

### 2. Install dependencies

```sh
npm install
```

### 3. Configure Environment Variables

Copy the example environment file:

```sh
cp .env.example .env
```

Edit `.env` and fill in your credentials:

```env
# Google Sheets Configuration
GOOGLE_SHEET_ID=your_sheet_id_here
GOOGLE_SERVICE_ACCOUNT_JSON={"type":"service_account",...}

# Email Configuration
SENDER=your_email@gmail.com
GOOGLE_APP_PASSWORD=your_16_character_app_password

# Server Configuration
PORT=3000

# Vite Frontend API URL
VITE_API_URL=http://localhost:3000
```

### 4. Google Sheets Setup

1. Create a Google Sheet with the following columns:

   - `Email` - Email addresses
   - `Payment Status` - Status (pending/verified)
   - `Mail sent` - Mail status (yes/no/failed)

2. Share the sheet with your service account email

3. Copy the Sheet ID from the URL:
   `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit`

### 5. Gmail App Password Setup

1. Enable 2-Factor Authentication on your Gmail account
2. Go to Google Account Settings → Security → App Passwords
3. Generate a new app password for "Mail"
4. Copy the 16-character password to your `.env` file

### 6. Google Service Account Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google Sheets API
4. Create a Service Account
5. Generate JSON credentials
6. Copy the entire JSON object to `GOOGLE_SERVICE_ACCOUNT_JSON` in `.env`

### 7. Customize Email Template

Edit `mail.eml` to customize your email content:

```eml
From: Your Name <sender@example.com>
To: recipient@example.com
Subject: Your Subject Here
MIME-Version: 1.0
Content-Type: text/html; charset=UTF-8

<!DOCTYPE html>
<html>
...your email HTML...
</html>
```

## Running the Application

### Development Mode

You'll need two terminal windows:

**Terminal 1 - Frontend:**

```sh
npm run dev
```

**Terminal 2 - Backend:**

```sh
npm run server:dev
```

The frontend will be available at `http://localhost:5173` (or another port if 5173 is busy)
The backend API will run at `http://localhost:3000`

### Production Build

```sh
# Build the frontend
npm run build

# Start the server (serves both API and built frontend)
npm run server
```

## API Endpoints

- `GET /api/getmails` - Fetch all emails from Google Sheets
- `POST /api/verify` - Verify payment for a specific row
- `POST /api/sendmails` - Send emails to verified recipients

## Project Structure

```
send-mails-cg/
├── src/
│   ├── components/      # React components
│   ├── lib/            # Utilities and API client
│   ├── pages/          # Page components
│   └── hooks/          # Custom React hooks
├── server.js           # Express server
├── mail.eml           # Email template
├── .env               # Environment variables (not in git)
└── package.json       # Dependencies and scripts
```

## Troubleshooting

### "Failed to fetch emails"

- Check that the backend server is running
- Verify `VITE_API_URL` is set correctly
- Check Google Sheets credentials

### "Authentication failed" (Gmail)

- Ensure you're using an App Password, not your regular password
- Verify 2FA is enabled on your Gmail account

### "Permission denied" (Google Sheets)

- Make sure the sheet is shared with your service account email
- Verify the Sheet ID is correct

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Project info

**URL**: https://lovable.dev/projects/d8739c0b-50b1-4318-a7b3-f93a54004b34

- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/d8739c0b-50b1-4318-a7b3-f93a54004b34) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
