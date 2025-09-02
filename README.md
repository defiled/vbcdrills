# Volleyball Drills Sign-up Page

A modern, retro-themed web application for volleyball drills registration. Built with React Router (formerly Remix), TypeScript, and Tailwind CSS.

## Features

- 🏐 **Beautiful Landing Page** - Retro volleyball-themed design with engaging visuals
- 📝 **Easy Registration** - Simple form with validation for quick sign-ups
- 💰 **Flexible Payment Options** - Pre-registration discount ($15) or pay at session ($20)
- 📧 **Automated Emails** - Confirmation emails to participants and notifications to admins
- 📊 **Google Sheets Integration** - Automatic data storage with weekly organization
- 📱 **Responsive Design** - Works perfectly on all devices

## Tech Stack

- **Framework**: React Router v7 (TypeScript)
- **Styling**: Tailwind CSS with custom retro theme
- **Email Service**: SendGrid
- **Data Storage**: Google Sheets API
- **Form Validation**: Zod
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ and npm
- Google Cloud account with Sheets API enabled
- SendGrid account for email services
- Google Sheets document for data storage

## Setup Instructions

### 1. Clone and Install

```bash
git clone <repository-url>
cd volleydrills
npm install
```

### 2. Configure Google Sheets API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google Sheets API
4. Create a Service Account:
   - Go to "IAM & Admin" > "Service Accounts"
   - Create new service account
   - Download JSON key file
5. Create a Google Sheets document
6. Share the sheet with your service account email (found in JSON key)

### 3. Configure SendGrid

1. Sign up at [SendGrid](https://sendgrid.com/)
2. Create an API key with full access
3. Verify your sender email address

### 4. Environment Configuration

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Update `.env` with:
- Google Sheets credentials from service account JSON
- SendGrid API key
- Admin email addresses (comma-separated)

### 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see the application.

## Project Structure

```
volleydrills/
├── app/
│   ├── components/       # React components
│   │   ├── Hero.tsx     # Landing page hero section
│   │   ├── DrillsInfo.tsx # Information about drills
│   │   └── SignupForm.tsx # Registration form
│   ├── routes/          # Route handlers
│   │   ├── _index.tsx   # Home page
│   │   ├── signup.tsx   # Form submission handler
│   │   └── success.tsx  # Success confirmation page
│   ├── services/        # External service integrations
│   │   ├── googleSheets.ts # Google Sheets API
│   │   └── email.ts     # SendGrid email service
│   ├── utils/           # Utility functions
│   │   ├── validation.ts # Form validation schemas
│   │   ├── dates.ts     # Date/week utilities
│   │   └── env.server.ts # Environment configuration
│   └── app.css          # Global styles with Tailwind
├── public/              # Static assets
└── .env                 # Environment variables (not in git)
```

## Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `GOOGLE_SHEETS_SPREADSHEET_ID` | ID of your Google Sheets document |
| `GOOGLE_SHEETS_CLIENT_EMAIL` | Service account email |
| `GOOGLE_SHEETS_PRIVATE_KEY` | Service account private key |
| `SENDGRID_API_KEY` | SendGrid API key |
| `SENDGRID_FROM_EMAIL` | Verified sender email |
| `SENDGRID_FROM_NAME` | Sender display name |
| `ADMIN_EMAILS` | Comma-separated admin emails |
| `APP_URL` | Application URL |

## Features in Detail

### Google Sheets Organization

- Creates weekly sheets automatically (e.g., "Week 35 - 2024")
- Headers: Timestamp, Name, Email, Skill Level, Comments, Payment Option, Payment Status
- Auto-formatting with colored headers

### Email Templates

- **Participant Email**: Confirmation with session details and what to bring
- **Admin Email**: New registration notification with all participant details

### Form Validation

- Name: Minimum 2 characters
- Email: Valid email format
- Skill Level: Required selection
- Payment Option: Required selection
- Comments: Optional

## Troubleshooting

### Google Sheets Not Working
- Verify service account has editor access to the sheet
- Check that Sheets API is enabled in Google Cloud Console
- Ensure private key format is correct (newlines preserved)

### Emails Not Sending
- Verify SendGrid API key is valid
- Check sender email is verified in SendGrid
- Ensure admin emails are correctly formatted

### Build Errors
- Run `npm run typecheck` to check TypeScript errors
- Ensure all environment variables are set
- Check Node.js version (18+ required)

## License

MIT

## Support

For issues or questions, contact: coach@volleyballdrills.com