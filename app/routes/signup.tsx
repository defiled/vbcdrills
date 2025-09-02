import type { ActionFunctionArgs } from 'react-router';
import { redirect } from 'react-router';
import { signupSchema } from '../utils/validation';
import { createGoogleSheetsService } from '../services/googleSheets';
import { createResendEmailService } from '../services/resendEmail';

export async function action({ request }: ActionFunctionArgs) {
  console.log('📝 Form submission received');
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  console.log('Form data:', data);
  
  // Validate form data
  const validationResult = signupSchema.safeParse(data);
  
  if (!validationResult.success) {
    console.error('❌ Validation failed:', validationResult.error.flatten().fieldErrors);
    return {
      success: false,
      errors: validationResult.error.flatten().fieldErrors,
    };
  }
  
  const signupData = validationResult.data;
  console.log('✅ Validation passed for:', signupData.name);
  
  let sheetsSuccess = false;
  let emailSuccess = false;
  
  try {
    // Save to Google Sheets
    console.log('📊 Attempting to save to Google Sheets...');
    const googleSheetsService = createGoogleSheetsService();
    if (googleSheetsService) {
      try {
        await googleSheetsService.appendSignupData(signupData);
        console.log('✅ Successfully saved to Google Sheets');
        sheetsSuccess = true;
      } catch (sheetsError) {
        console.error('⚠️ Google Sheets save failed:', sheetsError);
        // Continue anyway - we don't want to lose the signup
      }
    } else {
      console.warn('⚠️ Google Sheets service not configured');
    }
    
    // Send emails via Resend
    console.log('📧 Attempting to send emails via Resend...');
    const resendService = createResendEmailService();
    if (resendService) {
      try {
        // Get current week's signup count for admin email
        const weekSignups = await resendService.getTodaySignupCount() + 1; // +1 for current signup being added
        console.log(`📊 This week's signup count (including current): ${weekSignups}`);
        
        // Send confirmation to participant with calendar links
        console.log(`📤 Sending confirmation email to ${signupData.email}...`);
        await resendService.sendParticipantConfirmation(signupData);
        console.log('✅ Participant confirmation sent');
        
        // Send notification to all admins with statistics
        console.log('📤 Sending admin notifications...');
        await resendService.sendAdminNotifications(signupData, weekSignups);
        console.log('✅ Admin notifications sent');
        emailSuccess = true;
      } catch (emailError) {
        console.error('⚠️ Email send failed:', emailError);
        // Continue anyway - we have their info
      }
    } else {
      console.warn('⚠️ Email service not configured');
    }
    
    // Always redirect to success page - we have their info even if services failed
    const successUrl = new URL('/success', request.url);
    successUrl.searchParams.set('name', signupData.name);
    successUrl.searchParams.set('email', signupData.email);
    successUrl.searchParams.set('paymentOption', signupData.paymentOption);
    successUrl.searchParams.set('sheetsSuccess', sheetsSuccess.toString());
    successUrl.searchParams.set('emailSuccess', emailSuccess.toString());
    console.log(`✅ Redirecting to success page: ${successUrl.pathname}${successUrl.search}`);
    
    return redirect(successUrl.toString());
  } catch (error) {
    console.error('❌ Error processing signup:', error);
    console.error('Stack trace:', error instanceof Error ? error.stack : 'No stack trace');
    return {
      success: false,
      error: 'An error occurred while processing your registration. Please try again.',
    };
  }
}

// Default export required for React Router route
export default function SignupRoute() {
  // This route is only used for the action, not for display
  // The actual form is in the SignupModal component
  return null;
}