import { Form, useNavigation } from 'react-router';
import { useState } from 'react';
import { Send, User, Mail, Trophy, MessageSquare, CreditCard } from 'lucide-react';

export function SignupForm() {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <section id="signup" className="py-16 px-6 bg-gradient-to-b from-white to-volleyball-sand/30">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-retro text-4xl md:text-5xl text-volleyball-blue text-center mb-8">
          Sign Up Now
        </h2>
        <p className="text-center text-gray-700 mb-8">
          Reserve your spot and save $5 on each session!
        </p>
        
        <Form method="post" action="/signup" className="bg-white rounded-lg shadow-xl p-8 space-y-6">
          <div>
            <label htmlFor="name" className="flex items-center gap-2 font-sport text-lg text-volleyball-blue mb-2">
              <User className="w-5 h-5" />
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-3 border-2 border-volleyball-sand rounded-lg focus:border-volleyball-orange focus:outline-none transition-colors"
              placeholder="John Doe"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          
          <div>
            <label htmlFor="email" className="flex items-center gap-2 font-sport text-lg text-volleyball-blue mb-2">
              <Mail className="w-5 h-5" />
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-3 border-2 border-volleyball-sand rounded-lg focus:border-volleyball-orange focus:outline-none transition-colors"
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
          
          <div>
            <label htmlFor="skillLevel" className="flex items-center gap-2 font-sport text-lg text-volleyball-blue mb-2">
              <Trophy className="w-5 h-5" />
              Skill Level
            </label>
            <select
              id="skillLevel"
              name="skillLevel"
              required
              className="w-full px-4 py-3 border-2 border-volleyball-sand rounded-lg focus:border-volleyball-orange focus:outline-none transition-colors"
            >
              <option value="">Select your level</option>
              <option value="beginner">Beginner - New to volleyball</option>
              <option value="intermediate">Intermediate - Recreational player</option>
              <option value="advanced">Advanced - Competitive player</option>
            </select>
            {errors.skillLevel && <p className="text-red-500 text-sm mt-1">{errors.skillLevel}</p>}
          </div>
          
          <div>
            <label htmlFor="comments" className="flex items-center gap-2 font-sport text-lg text-volleyball-blue mb-2">
              <MessageSquare className="w-5 h-5" />
              Comments (Optional)
            </label>
            <textarea
              id="comments"
              name="comments"
              rows={4}
              className="w-full px-4 py-3 border-2 border-volleyball-sand rounded-lg focus:border-volleyball-orange focus:outline-none transition-colors"
              placeholder="Any specific goals or questions?"
            />
          </div>
          
          <div>
            <label className="flex items-center gap-2 font-sport text-lg text-volleyball-blue mb-3">
              <CreditCard className="w-5 h-5" />
              Payment Option
            </label>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-4 border-2 border-volleyball-sand rounded-lg cursor-pointer hover:bg-volleyball-sand/10 transition-colors">
                <input
                  type="radio"
                  name="paymentOption"
                  value="pay-now"
                  required
                  className="w-5 h-5 text-volleyball-orange focus:ring-volleyball-orange"
                />
                <div>
                  <span className="font-sport text-lg">Pay Now - $15</span>
                  <p className="text-sm text-gray-600">Save $5 by paying in advance</p>
                </div>
              </label>
              
              <label className="flex items-center gap-3 p-4 border-2 border-volleyball-sand rounded-lg cursor-pointer hover:bg-volleyball-sand/10 transition-colors">
                <input
                  type="radio"
                  name="paymentOption"
                  value="pay-at-session"
                  required
                  className="w-5 h-5 text-volleyball-orange focus:ring-volleyball-orange"
                />
                <div>
                  <span className="font-sport text-lg">Pay at Session - $20</span>
                  <p className="text-sm text-gray-600">Pay when you arrive</p>
                </div>
              </label>
            </div>
            {errors.paymentOption && <p className="text-red-500 text-sm mt-1">{errors.paymentOption}</p>}
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-volleyball-orange to-volleyball-yellow text-white font-sport text-xl py-4 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Signing up...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Sign Me Up!
              </>
            )}
          </button>
        </Form>
      </div>
    </section>
  );
}