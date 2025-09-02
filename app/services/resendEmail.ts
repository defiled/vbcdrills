import { Resend } from 'resend';
import type { SignupFormData } from '../utils/validation';
import { getCalendarLinks, getNextWednesdayDrill } from '../utils/calendar';
import { format } from 'date-fns';
import { createGoogleSheetsService } from './googleSheets';
import { env } from '../utils/env.server';
import { siteConfig, getFullLocation, getScheduleString, formatPrice } from '../config/site';

interface EmailConfig {
  apiKey: string;
  fromEmail: string;
  fromName: string;
  adminEmails: string[];
}

export class ResendEmailService {
  private resend: Resend;
  private config: EmailConfig;
  private googleSheetsUrl: string;

  constructor(config: EmailConfig) {
    this.config = config;
    this.resend = new Resend(config.apiKey);
    // Construct the Google Sheets URL from the spreadsheet ID
    const spreadsheetId = env.GOOGLE_SHEETS_SPREADSHEET_ID;
    this.googleSheetsUrl = spreadsheetId 
      ? `https://docs.google.com/spreadsheets/d/${spreadsheetId}`
      : '#';
  }

  async getTodaySignupCount(): Promise<number> {
    try {
      const googleSheetsService = createGoogleSheetsService();
      if (!googleSheetsService) return 0;
      
      // Get the actual count from the current week's sheet
      const count = await googleSheetsService.getCurrentWeekSignupCount();
      return count;
    } catch (error) {
      console.error('Error getting signup count:', error);
      return 0;
    }
  }

  async sendParticipantConfirmation(data: SignupFormData): Promise<void> {
    const paymentInfo = data.paymentOption === 'pay-now' 
      ? `Pre-registration (${formatPrice(siteConfig.pricing.preRegister)}) - Payment instructions will be sent separately`
      : `Pay at session (${formatPrice(siteConfig.pricing.walkIn)}) - Please bring cash or card`;

    const calendarLinks = getCalendarLinks();
    const { start, end } = getNextWednesdayDrill();

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e40af, #fb923c); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #fff; padding: 30px; border: 1px solid #ddd; border-radius: 0 0 10px 10px; }
            .info-box { background: #f5f5f5; padding: 15px; border-left: 4px solid #fb923c; margin: 20px 0; }
            .calendar-buttons { margin: 20px 0; text-align: center; }
            .calendar-button { display: inline-block; margin: 5px; padding: 10px 20px; background: #1e40af; color: white; text-decoration: none; border-radius: 5px; }
            .calendar-button:hover { background: #1e3a8a; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
            h1 { margin: 0; font-size: 32px; }
            h2 { color: #1e40af; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🏐 You're Registered!</h1>
              <p>${siteConfig.eventName}</p>
            </div>
            <div class="content">
              <p>Hi ${data.name},</p>
              
              <p>Thank you for signing up for Volleyball Drills! We're excited to have you join us at Setters.</p>
              
              <h2>Registration Details:</h2>
              <div class="info-box">
                <strong>Name:</strong> ${data.name}<br>
                <strong>Email:</strong> ${data.email}<br>
                <strong>Skill Level:</strong> ${data.skillLevel}<br>
                <strong>Payment:</strong> ${paymentInfo}
              </div>
              
              <h2>Session Information:</h2>
              <div class="info-box">
                <strong>When:</strong> ${getScheduleString()}<br>
                <strong>Next Session:</strong> ${format(start, 'EEEE, MMMM d, yyyy')}<br>
                <strong>Where:</strong> ${siteConfig.venue.fullName}<br>
                ${siteConfig.venue.area}, ${siteConfig.venue.city}, ${siteConfig.venue.state}
              </div>
              
              <h2>Add to Your Calendar:</h2>
              <div class="calendar-buttons">
                <a href="${calendarLinks.google}" class="calendar-button" style="background: #4285f4; color: white;">Add to Google Calendar</a>
                <a href="${calendarLinks.outlook}" class="calendar-button" style="background: #0078d4; color: white;">Add to Outlook</a>
                <a href="${calendarLinks.office365}" class="calendar-button" style="background: #ff8c00; color: white;">Add to Office 365</a>
              </div>
              <p style="text-align: center; font-size: 12px; color: #666;">
                Or download the <a href="#">ICS file</a> for other calendar apps
              </p>
              
              <h2>What to Bring:</h2>
              <ul>
                <li>Athletic wear and ${siteConfig.branding.courtType === 'sand' ? 'appropriate footwear (barefoot or sand socks)' : 'court shoes'}</li>
                <li>Water bottle</li>
                <li>Your game face!</li>
                ${data.paymentOption === 'pay-at-session' ? '<li>Payment (cash or card)</li>' : ''}
              </ul>
              
              ${data.comments ? `
              <h2>Your Comments:</h2>
              <p>${data.comments}</p>
              ` : ''}
              
              <p>If you have any questions, feel free to reply to this email.</p>
              
              <p>See you on the ${siteConfig.branding.courtType}!</p>
              
              <p><strong>${siteConfig.orgFullName}</strong></p>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} Volleyball Drills at Setters. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    try {
      await this.resend.emails.send({
        from: `${this.config.fromName} <${this.config.fromEmail}>`,
        to: data.email,
        subject: `${siteConfig.eventNameShort} Registration Confirmed`,
        html,
        attachments: [
          {
            filename: 'volleyball-drills.ics',
            content: Buffer.from(calendarLinks.icsContent).toString('base64'),
          }
        ]
      });
    } catch (error) {
      console.error('Error sending participant confirmation email:', error);
      throw new Error('Failed to send confirmation email');
    }
  }

  async sendAdminNotifications(data: SignupFormData, totalSignupsThisWeek: number): Promise<void> {
    const paymentInfo = data.paymentOption === 'pay-now' 
      ? `Pre-registration (${formatPrice(siteConfig.pricing.preRegister)})`
      : `Pay at session (${formatPrice(siteConfig.pricing.walkIn)})`;

    const sheetsUrl = this.googleSheetsUrl;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e40af, #1e3a8a); color: white; padding: 20px; text-align: center; }
            .content { background: #fff; padding: 20px; border: 1px solid #ddd; }
            .data-row { padding: 10px 0; border-bottom: 1px solid #eee; }
            .label { font-weight: bold; color: #1e40af; display: inline-block; width: 150px; }
            .stats-box { background: #e0f2fe; padding: 15px; border-radius: 5px; margin: 20px 0; }
            h1 { margin: 0; font-size: 24px; }
            .button { display: inline-block; padding: 10px 20px; background: #fb923c; color: white; text-decoration: none; border-radius: 5px; margin-top: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New ${siteConfig.eventNameShort} Registration</h1>
              <p>${siteConfig.venue.name} - ${siteConfig.schedule.dayName} Sessions</p>
            </div>
            <div class="content">
              <div class="stats-box">
                <strong>📊 This Week's Statistics:</strong><br>
                Total signups for this week's session: <strong>${totalSignupsThisWeek}</strong><br>
                Status: ✅ Successfully added to spreadsheet
              </div>
              
              <h2>Registration Details:</h2>
              <div class="data-row">
                <span class="label">Timestamp:</span>
                ${new Date().toLocaleString()}
              </div>
              <div class="data-row">
                <span class="label">Name:</span>
                ${data.name}
              </div>
              <div class="data-row">
                <span class="label">Email:</span>
                <a href="mailto:${data.email}">${data.email}</a>
              </div>
              <div class="data-row">
                <span class="label">Skill Level:</span>
                ${data.skillLevel}
              </div>
              <div class="data-row">
                <span class="label">Payment Option:</span>
                ${paymentInfo}
              </div>
              ${data.comments ? `
              <div class="data-row">
                <span class="label">Comments:</span>
                ${data.comments}
              </div>
              ` : ''}
              
              <div style="margin-top: 20px; padding: 15px; background: #f0f8ff; border-left: 4px solid #1e40af;">
                <strong>✅ Spreadsheet Updated</strong><br>
                This registration has been automatically appended to the Google Sheets document.<br>
                <a href="${sheetsUrl}" class="button" style="color: white;">Open Google Sheets</a>
              </div>
              
              <div style="margin-top: 20px; color: #666; font-size: 12px;">
                <p>Next session: ${getScheduleString()} at ${siteConfig.venue.name} (${siteConfig.venue.area})</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send to each admin email individually
    const emailPromises = this.config.adminEmails.map(adminEmail => 
      this.resend.emails.send({
        from: `${this.config.fromName} <${this.config.fromEmail}>`,
        to: adminEmail.trim(),
        subject: `New Registration: ${data.name} - ${siteConfig.eventNameShort}`,
        html,
      }).catch(error => {
        console.error(`Error sending admin email to ${adminEmail}:`, error);
      })
    );

    await Promise.all(emailPromises);
  }
}

export function createResendEmailService(): ResendEmailService | null {
  
  const apiKey = env.RESEND_API_KEY;
  const fromEmail = env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
  const fromName = siteConfig.orgName;
  const adminEmails = env.ADMIN_EMAILS?.split(',').map((email: string) => email.trim()) || ['waldorabie@gmail.com'];

  if (!apiKey) {
    console.error('Email service configuration is incomplete - no API key found');
    return null;
  }

  return new ResendEmailService({
    apiKey,
    fromEmail,
    fromName,
    adminEmails,
  });
}