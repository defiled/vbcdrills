import { google } from 'googleapis';
import { getWeekSheetTitle, formatDateTime } from '../utils/dates';
import type { SignupFormData } from '../utils/validation';
import { env } from '../utils/env.server';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

interface GoogleSheetsConfig {
  spreadsheetId: string;
  credentials: any; // Google service account credentials object
}

export class GoogleSheetsService {
  private sheets;
  private spreadsheetId: string;

  constructor(config: GoogleSheetsConfig) {
    // Create auth directly from credentials object
    const auth = new google.auth.GoogleAuth({
      credentials: config.credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets']
    });

    this.sheets = google.sheets({ version: 'v4', auth });
    this.spreadsheetId = config.spreadsheetId;
  }

  async getSheetId(sheetTitle: string): Promise<number | null> {
    try {
      const response = await this.sheets.spreadsheets.get({
        spreadsheetId: this.spreadsheetId,
      });

      const sheet = response.data.sheets?.find(
        (s) => s.properties?.title === sheetTitle
      );

      return sheet?.properties?.sheetId || null;
    } catch (error) {
      console.error('Error getting sheet ID:', error);
      return null;
    }
  }

  async createWeeklySheet(sheetTitle: string): Promise<void> {
    try {
      await this.sheets.spreadsheets.batchUpdate({
        spreadsheetId: this.spreadsheetId,
        requestBody: {
          requests: [
            {
              addSheet: {
                properties: {
                  title: sheetTitle,
                },
              },
            },
          ],
        },
      });

      // Add headers to the new sheet
      await this.sheets.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetTitle}!A1:G1`,
        valueInputOption: 'RAW',
        requestBody: {
          values: [
            [
              'Timestamp',
              'Name',
              'Email',
              'Skill Level',
              'Comments',
              'Payment Option',
              'Payment Status',
            ],
          ],
        },
      });

      // Format the header row
      const sheetId = await this.getSheetId(sheetTitle);
      if (sheetId !== null) {
        await this.sheets.spreadsheets.batchUpdate({
          spreadsheetId: this.spreadsheetId,
          requestBody: {
            requests: [
              {
                repeatCell: {
                  range: {
                    sheetId,
                    startRowIndex: 0,
                    endRowIndex: 1,
                  },
                  cell: {
                    userEnteredFormat: {
                      backgroundColor: { red: 0, green: 0.5, blue: 0.9 },
                      textFormat: {
                        foregroundColor: { red: 1, green: 1, blue: 1 },
                        fontSize: 12,
                        bold: true,
                      },
                    },
                  },
                  fields: 'userEnteredFormat(backgroundColor,textFormat)',
                },
              },
            ],
          },
        });
      }
    } catch (error) {
      console.error('Error creating weekly sheet:', error);
      throw new Error('Failed to create weekly sheet');
    }
  }

  async getCurrentWeekSignupCount(): Promise<number> {
    const sheetTitle = getWeekSheetTitle();
    
    try {
      // Try to get the values from the current week's sheet
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetTitle}!A:A`, // Just get the first column to count rows
      });
      
      // Count rows (subtract 1 for header)
      const rows = response.data.values || [];
      return Math.max(0, rows.length - 1); // Don't count header row
    } catch (error: any) {
      // If the sheet doesn't exist yet, return 0
      if (error?.response?.status === 400) {
        console.log(`Sheet "${sheetTitle}" doesn't exist yet, returning 0 signups`);
        return 0;
      }
      console.error('Error getting signup count:', error);
      return 0;
    }
  }

  async appendSignupData(data: SignupFormData): Promise<void> {
    const sheetTitle = getWeekSheetTitle();
    
    // Check if sheet exists, create if it doesn't
    const sheetId = await this.getSheetId(sheetTitle);
    if (sheetId === null) {
      await this.createWeeklySheet(sheetTitle);
    }

    // Prepare the data row
    const paymentStatus = data.paymentOption === 'pay-now' ? 'Pending verification' : 'Pay at door';
    const values = [
      [
        formatDateTime(),
        data.name,
        data.email,
        data.skillLevel,
        data.comments || '',
        data.paymentOption === 'pay-now' ? '$15 - Pre-registration' : '$20 - Walk-in',
        paymentStatus,
      ],
    ];

    try {
      await this.sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetTitle}!A:G`,
        valueInputOption: 'RAW',
        insertDataOption: 'INSERT_ROWS',
        requestBody: {
          values,
        },
      });
    } catch (error) {
      console.error('Error appending signup data:', error);
      throw new Error('Failed to append signup data');
    }
  }
}

function getServiceAccountCredentials(): any | null {
  // First, try to load from local file (development)
  const serviceAccountPaths = [
    'service-account.json',
    'google-service-account.json',
    'vbcdayton-service-account.json'
  ];

  for (const filename of serviceAccountPaths) {
    const filePath = join(process.cwd(), filename);
    if (existsSync(filePath)) {
      try {
        console.log(`📂 Loading service account from file: ${filename}`);
        const fileContent = readFileSync(filePath, 'utf8');
        return JSON.parse(fileContent);
      } catch (error) {
        console.error(`Error reading ${filename}:`, error);
      }
    }
  }

  // Second, try environment variable (production/Vercel)
  if (env.GOOGLE_SERVICE_ACCOUNT) {
    try {
      console.log('🔐 Loading service account from environment variable');
      // Handle both base64 and plain JSON
      let jsonString = env.GOOGLE_SERVICE_ACCOUNT;
      
      // Check if it's base64 encoded
      if (!jsonString.includes('{')) {
        jsonString = Buffer.from(jsonString, 'base64').toString('utf8');
      }
      
      return JSON.parse(jsonString);
    } catch (error) {
      console.error('Error parsing GOOGLE_SERVICE_ACCOUNT from env:', error);
    }
  }

  // Fallback to individual env vars (backward compatibility)
  if (env.GOOGLE_SHEETS_CLIENT_EMAIL && env.GOOGLE_SHEETS_PRIVATE_KEY) {
    console.log('📋 Using individual environment variables (legacy mode)');
    return {
      type: "service_account",
      client_email: env.GOOGLE_SHEETS_CLIENT_EMAIL,
      private_key: env.GOOGLE_SHEETS_PRIVATE_KEY,
    };
  }

  return null;
}

export function createGoogleSheetsService(): GoogleSheetsService | null {
  const spreadsheetId = env.GOOGLE_SHEETS_SPREADSHEET_ID;
  
  if (!spreadsheetId) {
    console.error('❌ GOOGLE_SHEETS_SPREADSHEET_ID not configured');
    return null;
  }

  const credentials = getServiceAccountCredentials();
  
  if (!credentials) {
    console.error('❌ Google Service Account credentials not found');
    console.error('Please provide either:');
    console.error('  1. A service-account.json file in the project root');
    console.error('  2. GOOGLE_SERVICE_ACCOUNT environment variable with the JSON content');
    return null;
  }

  console.log('📊 Google Sheets service configured for:', credentials.client_email);

  return new GoogleSheetsService({
    spreadsheetId,
    credentials,
  });
}