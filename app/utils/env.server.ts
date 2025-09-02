import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Validate and export environment variables
export const env = {
  // Google Sheets
  GOOGLE_SHEETS_SPREADSHEET_ID: process.env.GOOGLE_SHEETS_SPREADSHEET_ID || '',
  GOOGLE_SERVICE_ACCOUNT: process.env.GOOGLE_SERVICE_ACCOUNT || '',
  // Legacy support
  GOOGLE_SHEETS_CLIENT_EMAIL: process.env.GOOGLE_SHEETS_CLIENT_EMAIL || '',
  GOOGLE_SHEETS_PRIVATE_KEY: process.env.GOOGLE_SHEETS_PRIVATE_KEY || '',
  
  // Resend
  RESEND_API_KEY: process.env.RESEND_API_KEY || '',
  RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
  
  
  // Admin
  ADMIN_EMAILS: process.env.ADMIN_EMAILS || 'waldorabie@gmail.com',
  
  // App
  APP_NAME: process.env.APP_NAME || 'Volleyball Drills at Setters',
  APP_URL: process.env.APP_URL || 'http://localhost:5175',
  
  // Session Settings
  SESSION_WEEKDAY: parseInt(process.env.SESSION_WEEKDAY || '3', 10), // Default to Wednesday
};