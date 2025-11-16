# Deployment Guide

## Architecture

- **Frontend**: Vercel (https://send-mails-cg.vercel.app/)
- **Backend**: Separate Node.js hosting (Railway, Render, Heroku, etc.)

## Frontend Deployment (Vercel)

### 1. Vercel Environment Variables

In your Vercel project settings, add this environment variable:

```
VITE_API_URL=https://your-backend-url.com
```

**Important**: Replace `https://your-backend-url.com` with your actual backend URL after deploying the backend.

### 2. Vercel Configuration

Your frontend is already configured correctly. Vercel will automatically:

- Build using `npm run build`
- Serve the static files from the `dist` folder

### 3. Build Settings (if needed)

In Vercel dashboard:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

---

## Backend Deployment Options

Choose one of these platforms to deploy your backend:

### Option 1: Railway (Recommended)

1. Go to [Railway.app](https://railway.app/)
2. Create a new project from GitHub repo
3. Add these environment variables:
   ```
   GOOGLE_SHEET_ID=1DtnBeLM3p6kTLashS3JamoHDZkVoDUcNwU9c5sOmZRg
   GOOGLE_SERVICE_ACCOUNT_JSON={"type":"service_account",...}
   SENDER=csieeesbuceou@gmail.com
   GOOGLE_APP_PASSWORD=qxvgpdddoquvhmon
   PORT=3000
   FRONTEND_URL=https://send-mails-cg.vercel.app
   ```
4. Set start command: `node server.js`
5. Deploy!

### Option 2: Render

1. Go to [Render.com](https://render.com/)
2. Create a new Web Service
3. Connect your GitHub repo
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Add environment variables (same as above)
6. Deploy!

### Option 3: Heroku

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-backend-name`
4. Add environment variables:
   ```bash
   heroku config:set GOOGLE_SHEET_ID="1DtnBeLM3p6kTLashS3JamoHDZkVoDUcNwU9c5sOmZRg"
   heroku config:set SENDER="csieeesbuceou@gmail.com"
   heroku config:set GOOGLE_APP_PASSWORD="qxvgpdddoquvhmon"
   heroku config:set FRONTEND_URL="https://send-mails-cg.vercel.app"
   heroku config:set GOOGLE_SERVICE_ACCOUNT_JSON='{"type":"service_account",...}'
   ```
5. Deploy: `git push heroku main`

---

## Required Environment Variables

### Backend Environment Variables

Set these on your backend hosting platform:

```env
# Google Sheets
GOOGLE_SHEET_ID=1DtnBeLM3p6kTLashS3JamoHDZkVoDUcNwU9c5sOmZRg
GOOGLE_SERVICE_ACCOUNT_JSON={"type": "service_account", "project_id": "send-mail-478414", ...}

# Email
SENDER=csieeesbuceou@gmail.com
GOOGLE_APP_PASSWORD=qxvgpdddoquvhmon

# Server
PORT=3000

# CORS - Frontend URL
FRONTEND_URL=https://send-mails-cg.vercel.app
```

### Frontend Environment Variables (Vercel)

Set this in Vercel dashboard:

```env
VITE_API_URL=https://your-backend-url.com
```

---

## Deployment Steps

### Step 1: Deploy Backend First

1. Choose a backend hosting platform (Railway/Render/Heroku)
2. Deploy the backend with all environment variables
3. Get your backend URL (e.g., `https://your-app.railway.app`)
4. Test the backend: `https://your-app.railway.app/api/health`

### Step 2: Update Frontend Environment Variable

1. Go to Vercel dashboard → Your project → Settings → Environment Variables
2. Add/Update: `VITE_API_URL` = `https://your-backend-url.com`
3. Redeploy the frontend

### Step 3: Update Backend CORS

1. In your backend hosting platform
2. Update `FRONTEND_URL` = `https://send-mails-cg.vercel.app`
3. Redeploy backend

### Step 4: Test Everything

1. Visit: https://send-mails-cg.vercel.app
2. Click "Refresh" to load emails
3. Test payment verification
4. Test sending emails

---

## Important Files for Deployment

### Backend Needs:

- `server.js`
- `mail.eml`
- `package.json`
- Environment variables (set in hosting platform)

### Frontend Builds:

- All files build into `dist/` folder
- Vercel serves this automatically

---

## Development vs Production

### Local Development (.env)

```env
FRONTEND_URL=http://localhost:8080
VITE_API_URL=http://localhost:3000
```

### Production

**Backend** (Railway/Render/etc.):

```env
FRONTEND_URL=https://send-mails-cg.vercel.app
```

**Frontend** (Vercel):

```env
VITE_API_URL=https://your-backend-url.railway.app
```

---

## Troubleshooting

### CORS Errors

- Ensure `FRONTEND_URL` on backend matches your Vercel URL exactly
- Check for trailing slashes
- Verify both deployments are live

### API Connection Failed

- Check `VITE_API_URL` in Vercel is correct
- Test backend endpoint directly
- Check browser console for errors

### Email Not Sending

- Verify all backend environment variables are set
- Check Gmail App Password is correct
- Check backend logs for errors

### Google Sheets Access Denied

- Verify `GOOGLE_SERVICE_ACCOUNT_JSON` is correctly formatted
- Ensure no line breaks in the JSON
- Check sheet is shared with service account email

---

## Testing Backend Endpoints

Once backend is deployed, test these URLs:

```bash
# Health check
curl https://your-backend-url.com/api/health

# Get emails (requires Google Sheets setup)
curl https://your-backend-url.com/api/getmails

# Verify payment
curl -X POST https://your-backend-url.com/api/verify \
  -H "Content-Type: application/json" \
  -d '{"row": 1}'

# Send emails
curl -X POST https://your-backend-url.com/api/sendmails
```

---

## Cost Estimates

- **Vercel Frontend**: Free tier (perfect for this project)
- **Railway Backend**: ~$5/month (free $5 credit monthly)
- **Render Backend**: Free tier available (sleeps after inactivity)
- **Heroku Backend**: ~$7/month (no free tier)

**Recommendation**: Use Railway for best reliability and free credit.
