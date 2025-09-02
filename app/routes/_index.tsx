import type { MetaFunction } from 'react-router';
import { useState } from 'react';
import { Hero } from '../components/Hero';
import { DrillsInfo } from '../components/DrillsInfo';
import { SignupModal } from '../components/SignupModal';

export const meta: MetaFunction = () => {
  return [
    { title: "Volleyball Drills at Setters - Professional Coaching in Dayton" },
    { name: "description", content: "Join our volleyball drills every Wednesday at Setters Volleyball Bar in Dayton, Ohio. Professional coaching, all skill levels welcome. Save $5 with pre-registration!" },
    { property: "og:title", content: "Volleyball Drills - Level Up Your Game at Setters" },
    { property: "og:description", content: "Professional volleyball coaching every Wednesday. Back courts at Setters Volleyball Bar, Dayton." },
    { property: "og:type", content: "website" },
  ];
};

export default function Index() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-white">
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <DrillsInfo />
      <SignupModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      <footer className="relative bg-gradient-to-r from-primary-blue via-primary-blue-dark to-accent-orange-dark text-white py-12 px-6">
        {/* Decorative overlay */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative max-w-6xl mx-auto text-center">
          <p className="font-sport text-2xl mb-3">Volleyball Drills at Setters</p>
          <p className="text-white/80 mb-2">
            Every Wednesday • 6:00 PM - 9:00 PM • Back Courts
          </p>
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} All rights reserved | Dayton, Ohio
          </p>
        </div>
      </footer>
    </div>
  );
}