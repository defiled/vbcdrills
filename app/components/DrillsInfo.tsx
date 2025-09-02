import { MapPin, Clock, Users, Award, Check, Calendar, Beer } from 'lucide-react';

export function DrillsInfo() {
  const features = [
    "Professional volleyball coaching",
    "All skill levels welcome",
    "Focus on fundamentals and advanced techniques",
    "Small group sessions for personalized attention",
    "Game-like scenarios and drills",
    "Conditioning and agility training",
    "Post-drill social at the bar"
  ];

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-white via-neutral-light to-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary-blue/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-accent-orange/20 to-transparent rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-6xl mx-auto">
        <h2 className="font-retro text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-accent-orange text-center mb-16">
          About Our Drills
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Features */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100">
            <h3 className="font-sport text-2xl text-primary-blue-dark mb-6 flex items-center gap-2">
              <Award className="w-6 h-6 text-accent-orange" />
              What We Offer
            </h3>
            <ul className="space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-accent-orange flex-shrink-0 mt-1" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Info Cards */}
          <div className="space-y-6">
            {/* Schedule Card */}
            <div className="bg-gradient-to-r from-primary-blue/10 to-primary-blue-light/10 rounded-2xl p-6 border border-primary-blue/20">
              <h3 className="font-sport text-2xl text-primary-blue-dark mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-primary-blue" />
                Schedule
              </h3>
              <p className="text-gray-700">
                <strong className="text-primary-blue-dark">Every Wednesday</strong><br />
                6:00 PM - 9:00 PM<br />
                <span className="text-sm text-gray-600">3 hours of drills, training, and games</span>
              </p>
            </div>
            
            {/* Location Card */}
            <div className="bg-gradient-to-r from-accent-orange/10 to-accent-orange-vibrant/10 rounded-2xl p-6 border border-accent-orange/20">
              <h3 className="font-sport text-2xl text-primary-blue-dark mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-accent-orange" />
                Location
              </h3>
              <p className="text-gray-700">
                <strong className="text-primary-blue-dark">Setters Volleyball Bar</strong><br />
                Back Courts<br />
                Dayton, Ohio<br />
                <span className="text-sm text-gray-600">Indoor courts with bar access</span>
              </p>
            </div>
            
            {/* Venue Card */}
            <div className="bg-gradient-to-r from-primary-blue-electric/10 to-accent-orange-light/10 rounded-2xl p-6 border border-primary-blue-electric/20">
              <h3 className="font-sport text-2xl text-primary-blue-dark mb-4 flex items-center gap-2">
                <Beer className="w-6 h-6 text-accent-orange-vibrant" />
                About Setters
              </h3>
              <p className="text-gray-700">
                Dayton's premier volleyball bar with professional courts and a full-service bar. 
                Perfect for improving your game and socializing afterward!
              </p>
            </div>
          </div>
        </div>
        
        {/* Group Size */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100 mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Users className="w-8 h-8 text-accent-orange" />
            <h3 className="font-sport text-2xl text-primary-blue-dark">
              Limited Group Size
            </h3>
          </div>
          <p className="text-center text-gray-700 max-w-2xl mx-auto">
            We limit each session to <strong className="text-accent-orange">12 participants</strong> to ensure 
            quality instruction, personalized feedback, and maximum court time for everyone. 
            <span className="block mt-2 text-sm text-gray-600">Pre-register to guarantee your spot!</span>
          </p>
        </div>
        
        {/* Coach Section */}
        <div className="relative bg-gradient-to-r from-primary-blue via-primary-blue-dark to-accent-orange-dark rounded-2xl p-10 text-center overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>
          
          <Award className="w-12 h-12 text-white mx-auto mb-4 relative z-10" />
          <h3 className="font-sport text-3xl text-white mb-4 relative z-10">
            Meet Your Coach
          </h3>
          <p className="text-white/90 max-w-2xl mx-auto relative z-10">
            Our experienced coaches bring years of competitive volleyball experience, 
            including collegiate and professional play. Certified by USA Volleyball with 
            a passion for developing players at all levels, from beginners to advanced competitors.
          </p>
        </div>
      </div>
    </section>
  );
}