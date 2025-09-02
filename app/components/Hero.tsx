import { ArrowRight, Sparkles } from 'lucide-react';
import { siteConfig, formatPrice } from '../config/site';

interface HeroProps {
  onOpenModal: () => void;
}

export function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Modern gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-blue via-primary-blue-dark to-accent-orange-dark"></div>
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-accent-orange/20 to-transparent animate-pulse"></div>
      </div>
      
      {/* Retro grain texture */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }}></div>
      
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-accent-orange/20 to-accent-orange-vibrant/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-primary-blue-electric/20 to-primary-blue-light/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-gradient-to-br from-accent-orange-light/10 to-accent-orange/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6">
          <Sparkles className="w-4 h-4 text-accent-orange" />
          <span className="text-sm font-medium text-white">Limited Spots Available</span>
        </div>
        
        {/* Main heading */}
        <h1 className="font-retro text-7xl md:text-9xl text-white mb-6 tracking-wider drop-shadow-2xl">
          VOLLEYBALL
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-orange via-accent-orange-vibrant to-accent-orange-light">
            DRILLS
          </span>
        </h1>
        
        {/* Tagline */}
        <p className="font-sport text-2xl md:text-3xl text-white/90 mb-8 drop-shadow-lg">
          {siteConfig.branding.tagline} at {siteConfig.venue.name}
        </p>
        
        {/* Schedule info */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-3">
            <p className="text-white font-sport text-lg">Every {siteConfig.schedule.dayName}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-3">
            <p className="text-white font-sport text-lg">{siteConfig.schedule.startTime} - {siteConfig.schedule.endTime}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-3">
            <p className="text-white font-sport text-lg">{siteConfig.venue.area}</p>
          </div>
        </div>
        
        {/* CTA Button */}
        <button
          onClick={onOpenModal}
          className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-accent-orange to-accent-orange-vibrant hover:from-accent-orange-vibrant hover:to-accent-orange text-white font-sport text-xl px-10 py-5 rounded-full shadow-2xl hover:shadow-accent-orange/50 transform hover:scale-105 transition-all duration-300"
        >
          <span>Pre-Register Now</span>
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          
          {/* Pulse effect */}
          <span className="absolute inset-0 rounded-full bg-accent-orange opacity-30 animate-ping"></span>
        </button>
        
        {/* Price info */}
        <p className="mt-6 text-white/80 font-medium">
          Save {formatPrice(siteConfig.pricing.walkIn - siteConfig.pricing.preRegister)} with pre-registration • Walk-ins welcome
        </p>
      </div>
    </section>
  );
}