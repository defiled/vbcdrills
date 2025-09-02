import type { LoaderFunctionArgs, MetaFunction } from 'react-router';
import { Link, useLoaderData } from 'react-router';
import { CheckCircle, Home, Calendar, Mail, MapPin } from 'lucide-react';
import { siteConfig, getFullLocation, getScheduleString, formatPrice } from '../config/site';

export const meta: MetaFunction = () => {
  return [
    { title: `Registration Successful - ${siteConfig.eventName}` },
    { name: "robots", content: "noindex" },
  ];
};

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const name = url.searchParams.get('name') || '';
  const email = url.searchParams.get('email') || '';
  const paymentOption = url.searchParams.get('paymentOption') || 'pay-at-session';
  const sheetsSuccess = url.searchParams.get('sheetsSuccess') === 'true';
  const emailSuccess = url.searchParams.get('emailSuccess') === 'true';
  
  return { name, email, paymentOption, sheetsSuccess, emailSuccess };
}

export default function Success() {
  const { name, email, paymentOption, sheetsSuccess, emailSuccess } = useLoaderData<typeof loader>();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-blue via-primary-blue-dark to-accent-orange-dark flex items-center justify-center px-6">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-8 text-center">
            <CheckCircle className="w-20 h-20 text-white mx-auto mb-4 animate-bounce-slow" />
            <h1 className="font-retro text-4xl md:text-5xl text-white mb-2">
              SUCCESS!
            </h1>
            <p className="text-white/90 text-lg">
              Your registration is confirmed
            </p>
          </div>
          
          <div className="p-8 space-y-6">
            <div className="text-center">
              <p className="text-xl text-gray-700 mb-2">
                Thank you, <span className="font-sport text-primary-blue-dark">{name || 'Volleyball Player'}</span>!
              </p>
              {emailSuccess ? (
                <>
                  <p className="text-gray-600">
                    We've sent a confirmation email to:
                  </p>
                  <p className="font-sport text-lg text-accent-orange-dark mt-1">
                    {email || 'your email address'}
                  </p>
                </>
              ) : (
                <p className="text-gray-600">
                  Your registration has been received!
                </p>
              )}
            </div>
            
            {/* Venmo Payment Section for Pre-pay Option */}
            {paymentOption === 'pay-now' && (
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 space-y-4 border-2 border-purple-200">
                <h2 className="font-sport text-2xl text-primary-blue-dark flex items-center gap-2">
                  💳 Pre-Registration Payment
                </h2>
                
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-gray-700 mb-3">
                    Save ${siteConfig.pricing.walkIn - siteConfig.pricing.preRegister} by paying now! Send <span className="font-bold text-green-600">{formatPrice(siteConfig.pricing.preRegister)}</span> via Venmo to:
                  </p>
                  
                  {/* Venmo QR Code */}
                  {siteConfig.payment.venmoQRCode ? (
                    <img 
                      src={siteConfig.payment.venmoQRCode} 
                      alt="Venmo QR Code" 
                      className="mx-auto w-48 h-48 rounded-lg border-2 border-purple-300"
                    />
                  ) : (
                    <div className="mx-auto w-48 h-48 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex flex-col items-center justify-center border-2 border-purple-300">
                      <svg className="w-20 h-20 text-purple-600 mb-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M3.9 1.9C4.3 1 5 0.6 5.8 0.6c1.4 0 2.1 0.8 2.1 1.9 0 1.2-0.8 2.9-2.3 4.9L3.5 11h5.8v2.3H0.8V11l3.4-5.7c0.8-1.4 1.3-2.4 1.3-3.1 0-0.5-0.3-0.8-0.8-0.8-0.4 0-0.6 0.2-0.8 0.5L3.9 1.9z"/>
                      </svg>
                      <p className="text-sm text-purple-700 font-bold">Venmo QR Code</p>
                      <p className="text-xs text-gray-600">(Coming Soon)</p>
                    </div>
                  )}
                  
                  <div className="mt-4 p-3 bg-purple-50 rounded">
                    <p className="text-sm text-purple-800 font-semibold">{siteConfig.payment.venmoHandle}</p>
                    <p className="text-xs text-gray-600 mt-1">{siteConfig.payment.paymentNote}</p>
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-3">
                    ℹ️ We'll verify your payment when you arrive
                  </p>
                </div>
              </div>
            )}
            
            <div className="bg-gradient-to-r from-primary-blue/5 to-accent-orange/5 rounded-xl p-6 space-y-4">
              <h2 className="font-sport text-2xl text-primary-blue-dark flex items-center gap-2">
                <Calendar className="w-6 h-6" />
                Next Steps
              </h2>
              
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-accent-orange mt-1">1.</span>
                  <div>
                    <strong>Check your email</strong> for detailed information and payment instructions (if applicable)
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-orange mt-1">2.</span>
                  <div>
                    <strong>Mark your calendar</strong> for {siteConfig.schedule.dayName}, {siteConfig.schedule.startTime} - {siteConfig.schedule.endTime}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-orange mt-1">3.</span>
                  <div>
                    <strong>Come prepared</strong> - bring athletic wear, water, and your game face!
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-blue-50 border-l-4 border-primary-blue p-4 rounded">
              <p className="text-primary-blue-dark flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5" />
                <span className="font-sport">Location Reminder</span>
              </p>
              <p className="text-gray-600 text-sm">
                {siteConfig.venue.fullName} - {siteConfig.venue.area}<br />
                {siteConfig.venue.city}, {siteConfig.venue.state}<br />
                {getScheduleString()}
              </p>
            </div>
            
            {!emailSuccess && (
              <div className="bg-amber-50 border-l-4 border-accent-orange p-4 rounded">
                <p className="text-primary-blue-dark flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  <span className="font-sport">Email Notification Pending</span>
                </p>
                <p className="text-gray-600 text-sm mt-1">
                  We're experiencing a temporary issue with email notifications, but your registration is confirmed!
                </p>
              </div>
            )}
            
            {emailSuccess && (
              <div className="bg-amber-50 border-l-4 border-accent-orange p-4 rounded">
                <p className="text-primary-blue-dark flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  <span className="font-sport">Didn't receive an email?</span>
                </p>
                <p className="text-gray-600 text-sm mt-1">
                  Check your spam folder or contact us for assistance
                </p>
              </div>
            )}
            
            <div className="text-center pt-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-orange to-accent-orange-vibrant text-white font-sport text-lg px-8 py-3 rounded-full hover:shadow-lg transform hover:scale-105 transition-all"
              >
                <Home className="w-5 h-5" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-6 text-white/80">
          <p className="text-sm">
            We're excited to see you at {siteConfig.venue.name}!
          </p>
        </div>
      </div>
    </div>
  );
}