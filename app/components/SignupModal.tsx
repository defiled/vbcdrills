import { Form, useNavigation } from 'react-router';
import { useState, useEffect } from 'react';
import { X, Send, User, Mail, Trophy, MessageSquare, CreditCard, CheckCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SignupModal({ isOpen, onClose }: SignupModalProps) {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-in fade-in duration-200"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200"
        onClick={onClose}
      >
        <div 
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white to-neutral-light rounded-2xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white transition-colors z-10"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
          
          {/* Header with gradient */}
          <div className="relative bg-gradient-to-r from-primary-blue via-primary-blue-dark to-accent-orange-dark p-8 rounded-t-2xl">
            <div className="absolute inset-0 bg-black/10 rounded-t-2xl"></div>
            <div className="relative">
              <h2 className="font-retro text-4xl md:text-5xl text-white text-center mb-2">
                Pre-Register Now
              </h2>
              <p className="text-center text-white/90 font-sport text-lg">
                Save $5 and secure your spot!
              </p>
            </div>
          </div>
          
          {/* Form */}
          <Form method="post" action="/signup" className="p-8 space-y-6">
            {/* Pricing badges */}
            <div className="flex justify-center gap-4 mb-6">
              <div className="flex items-center gap-2 bg-gradient-to-r from-accent-orange/10 to-accent-orange-vibrant/10 border border-accent-orange/30 rounded-full px-4 py-2">
                <CheckCircle className="w-4 h-4 text-accent-orange" />
                <span className="font-sport text-accent-orange-dark">Pre-register: $15</span>
              </div>
              <div className="text-gray-500 flex items-center">
                <span>Walk-in: $20</span>
              </div>
            </div>
            
            {/* Name field */}
            <div>
              <label htmlFor="name" className="flex items-center gap-2 font-sport text-lg text-primary-blue-dark mb-2">
                <User className="w-5 h-5" />
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent-orange focus:ring-4 focus:ring-accent-orange/20 focus:outline-none transition-all"
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
            
            {/* Email field */}
            <div>
              <label htmlFor="email" className="flex items-center gap-2 font-sport text-lg text-primary-blue-dark mb-2">
                <Mail className="w-5 h-5" />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent-orange focus:ring-4 focus:ring-accent-orange/20 focus:outline-none transition-all"
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
            
            {/* Skill Level */}
            <div>
              <label htmlFor="skillLevel" className="flex items-center gap-2 font-sport text-lg text-primary-blue-dark mb-2">
                <Trophy className="w-5 h-5" />
                Skill Level
              </label>
              <select
                id="skillLevel"
                name="skillLevel"
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent-orange focus:ring-4 focus:ring-accent-orange/20 focus:outline-none transition-all"
              >
                <option value="">Select your level</option>
                <option value="beginner">Beginner - New to volleyball</option>
                <option value="intermediate">Intermediate - Recreational player</option>
                <option value="advanced">Advanced - Competitive player</option>
              </select>
              {errors.skillLevel && <p className="text-red-500 text-sm mt-1">{errors.skillLevel}</p>}
            </div>
            
            {/* Comments */}
            <div>
              <label htmlFor="comments" className="flex items-center gap-2 font-sport text-lg text-primary-blue-dark mb-2">
                <MessageSquare className="w-5 h-5" />
                Comments (Optional)
              </label>
              <textarea
                id="comments"
                name="comments"
                rows={3}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent-orange focus:ring-4 focus:ring-accent-orange/20 focus:outline-none transition-all resize-none"
                placeholder="Any specific goals or questions?"
              />
            </div>
            
            {/* Payment Option */}
            <div>
              <label className="flex items-center gap-2 font-sport text-lg text-primary-blue-dark mb-3">
                <CreditCard className="w-5 h-5" />
                Payment Option
              </label>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-accent-orange hover:bg-accent-orange/5 transition-all">
                  <input
                    type="radio"
                    name="paymentOption"
                    value="pay-now"
                    required
                    className="w-5 h-5 text-accent-orange focus:ring-accent-orange"
                  />
                  <div>
                    <span className="font-sport text-lg text-primary-blue-dark">Pay Now - $15</span>
                    <p className="text-sm text-gray-600">Save $5 by paying in advance</p>
                  </div>
                </label>
                
                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-accent-orange hover:bg-accent-orange/5 transition-all">
                  <input
                    type="radio"
                    name="paymentOption"
                    value="pay-at-session"
                    required
                    className="w-5 h-5 text-accent-orange focus:ring-accent-orange"
                  />
                  <div>
                    <span className="font-sport text-lg text-primary-blue-dark">Pay at Session - $20</span>
                    <p className="text-sm text-gray-600">Pay when you arrive</p>
                  </div>
                </label>
              </div>
              {errors.paymentOption && <p className="text-red-500 text-sm mt-1">{errors.paymentOption}</p>}
            </div>
            
            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-accent-orange to-accent-orange-vibrant hover:from-accent-orange-vibrant hover:to-accent-orange text-white font-sport text-xl py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Signing up...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Complete Registration
                </>
              )}
            </button>
            
            {/* Location info */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-center text-gray-600 text-sm">
                <strong className="text-primary-blue-dark">Location:</strong> Setters Volleyball Bar<br />
                Back Courts • Dayton, Ohio<br />
                Every Wednesday, 6:00 PM - 9:00 PM
              </p>
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}