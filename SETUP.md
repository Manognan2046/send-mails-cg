# Quick Setup Guide

## 1. Install Dependencies

```powershell
npm install
```

## 2. Configure Environment Variables

1. Copy `.env.example` to `.env`
2. Fill in the required values:

### Google Sheet ID

- Open your Google Sheet
- Copy the ID from the URL: `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit`
- Paste into `GOOGLE_SHEET_ID`

### Google Service Account JSON

- Go to [Google Cloud Console](https://console.cloud.google.com/)
- Create/select a project
- Enable Google Sheets API
- Create Service Account
- Download JSON credentials
- Copy the ENTIRE JSON content (as one line) to `GOOGLE_SERVICE_ACCOUNT_JSON`

### Gmail Configuration

- Use your Gmail address for `SENDER`
- For `GOOGLE_APP_PASSWORD`:
  1. Enable 2FA on Gmail
  2. Go to Google Account → Security → App Passwords
  3. Generate password for "Mail"
  4. Copy the 16-character password (no spaces)

## 3. Set Up Google Sheet

Your sheet should have these columns:

- **Email** - Email addresses of recipients
- **Payment Status** - `pending` or `verified`
- **Mail sent** - `yes`, `no`, or `failed`

Share the sheet with your service account email (found in the JSON credentials).

## 4. Customize Email Template

Edit `mail.eml` with your email content:

- Change the subject line
- Update the HTML body
- Modify sender name and email

## 5. Run the Application

### Development (two terminals needed):

**Terminal 1 - Frontend:**

```powershell
npm run dev
```

**Terminal 2 - Backend:**

```powershell
npm run server:dev
```

Visit: http://localhost:8080

### Production:

```powershell
npm run build
npm run server
```

Visit: http://localhost:3000

## Common Issues

### CORS Errors

- Make sure both frontend (port 8080) and backend (port 3000) are running
- Check that `VITE_API_URL` is set in `.env`

### Authentication Errors

- Verify Google Service Account JSON is valid
- Check that Gmail App Password is correct (16 characters, no spaces)
- Ensure 2FA is enabled on Gmail

### Sheet Access Denied

- Share the sheet with the service account email
- Give "Editor" permissions
- Double-check the Sheet ID

## Testing the Setup

1. Add test emails to your Google Sheet
2. Set some emails to "verified" payment status
3. Click "Refresh" in the dashboard
4. Verify that emails appear in the correct sections
5. Test the "Verify Payment" button
6. Test the "Send All" button with verified emails

## Environment Variables Reference

```env
GOOGLE_SHEET_ID=              # Your Google Sheet ID
GOOGLE_SERVICE_ACCOUNT_JSON=  # Full JSON credentials (one line)
SENDER=                       # Your Gmail address
GOOGLE_APP_PASSWORD=          # Gmail App Password (16 chars)
PORT=3000                     # Backend server port
VITE_API_URL=http://localhost:3000  # API URL for frontend
```

## Need Help?

- Check the main README.md for detailed documentation
- Verify all environment variables are set correctly
- Check the browser console for error messages
- Check the server terminal for backend errors
