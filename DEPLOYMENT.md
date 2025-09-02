# Deployment Guide for Volleyball Drills App

## Local Development Setup

1. **Google Service Account**:
   - Place your service account JSON file in the project root
   - Name it one of: `service-account.json`, `google-service-account.json`, or `vbcdayton-service-account.json`
   - This file is automatically ignored by git

2. **Environment Variables**:
   - Copy `.env.example` to `.env`
   - Set `GOOGLE_SHEETS_SPREADSHEET_ID` to your Google Sheets ID
   - Set `RESEND_API_KEY` to your Resend API key

3. **Google Sheets Setup**:
   - Share your Google Sheet with the service account email (found in your JSON file)
   - Give it "Editor" permissions

## Vercel Deployment

### 1. Prepare Your Service Account JSON

Since Vercel uses environment variables, you need to add your service account JSON as a single environment variable:

```bash
# Option A: Copy the entire JSON content
cat service-account.json
# Copy the output

# Option B: Base64 encode it (optional, but cleaner)
base64 -i service-account.json | tr -d '\n'
# Copy the output
```

### 2. Configure Vercel Environment Variables

In your Vercel project settings, add these environment variables:

- `GOOGLE_SHEETS_SPREADSHEET_ID`: Your Google Sheets ID
- `GOOGLE_SERVICE_ACCOUNT`: Paste the entire JSON content (or base64 string)
- `RESEND_API_KEY`: Your Resend API key
- `RESEND_FROM_EMAIL`: Your verified Resend sender email (or use `onboarding@resend.dev` for testing)
- `ADMIN_EMAILS`: Comma-separated admin emails
- `SESSION_WEEKDAY`: Day of week (0-6, where 3 = Wednesday)
- `APP_URL`: Your production URL (e.g., `https://yourdomain.com`)

### 3. Deploy to Vercel

```bash
# Install Vercel CLI if you haven't
npm i -g vercel

# Deploy
vercel

# Or push to GitHub and connect to Vercel
git push origin main
```

### 4. Post-Deployment

1. **Test the form** on your production URL
2. **Check logs** in Vercel dashboard if issues occur
3. **Verify emails** are being sent (check spam folders)
4. **Check Google Sheets** for new entries

## Troubleshooting

### Google Sheets Not Working

1. **"Invalid JWT Signature" error**:
   - Make sure the service account JSON is properly formatted
   - If using base64, ensure it's decoded correctly
   - Check that line breaks in private key are preserved

2. **Permission denied**:
   - Verify the Google Sheet is shared with the service account email
   - Check that "Editor" permissions are granted

### Emails Not Sending

1. **Check Resend API key** is valid
2. **Verify sender email** is authorized in Resend
3. **Check Vercel function logs** for detailed error messages

### Environment Variables Not Loading

1. **Restart Vercel deployment** after adding env vars
2. **Check variable names** match exactly
3. **Ensure no quotes** around values in Vercel dashboard

## Security Notes

- Never commit service account JSON files to git
- Keep `.env` files local only
- Use Vercel's environment variables for production secrets
- Rotate API keys periodically