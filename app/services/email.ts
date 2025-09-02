import sgMail from '@sendgrid/mail';
import type { SignupFormData } from '../utils/validation';

interface EmailConfig {
  apiKey: string;
  fromEmail: string;
  fromName: string;
  adminEmails: string[];
}

export class EmailService {
  private config: EmailConfig;

  constructor(config: EmailConfig) {
    this.config = config;
    sgMail.setApiKey(config.apiKey);
  }

  async sendParticipantConfirmation(data: SignupFormData): Promise<void> {
    const paymentInfo = data.paymentOption === 'pay-now' 
      ? 'Pre-registration ($15) - Payment instructions will be sent separately'
      : 'Pay at session ($20) - Please bring cash or card';

    const msg = {
      to: data.email,
      from: {
        email: this.config.fromEmail,
        name: this.config.fromName,
      },
      subject: 'Volleyball Drills Registration Confirmed!',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #FF6B35, #FFD23F); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
              .content { background: #fff; padding: 30px; border: 1px solid #ddd; border-radius: 0 0 10px 10px; }
              .info-box { background: #f5f5f5; padding: 15px; border-left: 4px solid #FF6B35; margin: 20px 0; }
              .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
              h1 { margin: 0; font-size: 32px; }
              h2 { color: #004E89; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🏐 You're Registered!</h1>
              </div>
              <div class="content">
                <p>Hi ${data.name},</p>
                
                <p>Thank you for signing up for Volleyball Drills! We're excited to have you join us.</p>
                
                <h2>Registration Details:</h2>
                <div class="info-box">
                  <strong>Name:</strong> ${data.name}<br>
                  <strong>Email:</strong> ${data.email}<br>
                  <strong>Skill Level:</strong> ${data.skillLevel}<br>
                  <strong>Payment:</strong> ${paymentInfo}
                </div>
                
                <h2>Session Information:</h2>
                <div class="info-box">
                  <strong>When:</strong> Tuesday & Thursday, 6:00 PM - 8:00 PM<br>
                  <strong>Where:</strong> Beach Volleyball Courts<br>
                  Santa Monica Beach, 2600 Barnard Way, Santa Monica, CA 90405
                </div>
                
                <h2>What to Bring:</h2>
                <ul>
                  <li>Comfortable athletic wear</li>
                  <li>Water bottle</li>
                  <li>Sunscreen (for outdoor sessions)</li>
                  <li>Positive attitude and ready to learn!</li>
                </ul>
                
                ${data.comments ? `
                <h2>Your Comments:</h2>
                <p>${data.comments}</p>
                ` : ''}
                
                <p>If you have any questions, feel free to reply to this email.</p>
                
                <p>See you on the court!</p>
                
                <p><strong>Coach Mike Johnson</strong><br>
                Volleyball Drills</p>
              </div>
              <div class="footer">
                <p>© ${new Date().getFullYear()} Volleyball Drills. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
        Hi ${data.name},
        
        Thank you for signing up for Volleyball Drills! We're excited to have you join us.
        
        Registration Details:
        - Name: ${data.name}
        - Email: ${data.email}
        - Skill Level: ${data.skillLevel}
        - Payment: ${paymentInfo}
        
        Session Information:
        - When: Tuesday & Thursday, 6:00 PM - 8:00 PM
        - Where: Beach Volleyball Courts, Santa Monica Beach
        
        See you on the court!
        
        Coach Mike Johnson
        Volleyball Drills
      `,
    };

    try {
      await sgMail.send(msg);
    } catch (error) {
      console.error('Error sending participant confirmation email:', error);
      throw new Error('Failed to send confirmation email');
    }
  }

  async sendAdminNotification(data: SignupFormData): Promise<void> {
    const paymentInfo = data.paymentOption === 'pay-now' 
      ? 'Pre-registration ($15)'
      : 'Pay at session ($20)';

    const msg = {
      to: this.config.adminEmails,
      from: {
        email: this.config.fromEmail,
        name: this.config.fromName,
      },
      subject: `New Volleyball Drills Registration - ${data.name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #004E89; color: white; padding: 20px; text-align: center; }
              .content { background: #fff; padding: 20px; border: 1px solid #ddd; }
              .data-row { padding: 10px 0; border-bottom: 1px solid #eee; }
              .label { font-weight: bold; color: #004E89; display: inline-block; width: 150px; }
              h1 { margin: 0; font-size: 24px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>New Registration Received</h1>
              </div>
              <div class="content">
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
                  ${data.email}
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
                
                <p style="margin-top: 20px; padding: 15px; background: #f0f8ff; border-left: 4px solid #004E89;">
                  This registration has been automatically added to the Google Sheets document.
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
        New Registration Received
        
        Timestamp: ${new Date().toLocaleString()}
        Name: ${data.name}
        Email: ${data.email}
        Skill Level: ${data.skillLevel}
        Payment Option: ${paymentInfo}
        ${data.comments ? `Comments: ${data.comments}` : ''}
        
        This registration has been automatically added to the Google Sheets document.
      `,
    };

    try {
      await sgMail.send(msg);
    } catch (error) {
      console.error('Error sending admin notification email:', error);
      // Don't throw error for admin emails - participant confirmation is more important
    }
  }
}

export function createEmailService(): EmailService | null {
  // Import env dynamically to avoid client-side import
  const { env } = require('../utils/env.server');
  
  const apiKey = env.SENDGRID_API_KEY;
  const fromEmail = env.SENDGRID_FROM_EMAIL;
  const fromName = env.SENDGRID_FROM_NAME;
  const adminEmails = env.ADMIN_EMAILS?.split(',').map((email: string) => email.trim());

  if (!apiKey || !fromEmail || !adminEmails?.length) {
    console.error('Email service configuration is incomplete');
    return null;
  }

  return new EmailService({
    apiKey,
    fromEmail,
    fromName,
    adminEmails,
  });
}