import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Hotel, Compass, Car } from 'lucide-react';

interface OnboardingProps {
  onStart: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onStart }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-between overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-10" />
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80"
          alt="Tropical Beach"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 w-full flex flex-col items-center justify-center flex-grow px-8 pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="w-20 h-20 bg-white/20 backdrop-blur-2xl rounded-3xl flex items-center justify-center shadow-2xl border border-white/10">
            <Compass className="text-white w-10 h-10" />
          </div>
          <div className="text-center space-y-2">
            <h1 className="font-headline font-black text-6xl text-white tracking-tighter drop-shadow-lg">
              Voyager
            </h1>
            <p className="font-body text-lg text-white/90 font-medium tracking-wide">
              The Digital Concierge
            </p>
          </div>
        </motion.div>
      </div>

      <div className="relative z-20 w-full max-w-lg px-8 pb-16 space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4 text-center"
        >
          <h2 className="font-headline font-bold text-3xl text-white leading-tight">
            Your next great<br />
            <span className="text-primary-container">adventure awaits.</span>
          </h2>
          <p className="font-body text-sm text-white/70 leading-relaxed max-w-[280px] mx-auto">
            Curated destinations and premium experiences tailored for the modern traveler.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col gap-4"
        >
          <button 
            onClick={onStart}
            className="group relative w-full overflow-hidden bg-gradient-to-br from-primary-container to-primary text-white font-headline font-bold py-5 rounded-3xl shadow-2xl transition-all duration-300 active:scale-95 hover:shadow-primary/30 flex items-center justify-center gap-2"
          >
            Get Started
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>

          <div className="flex justify-center items-center gap-8 py-2">
            <div className="flex flex-col items-center gap-1 opacity-80">
              <Hotel className="text-white/60 w-5 h-5" />
              <span className="text-[10px] uppercase font-bold tracking-[0.1em] text-white/60">Stays</span>
            </div>
            <div className="flex flex-col items-center gap-1 opacity-80">
              <Compass className="text-white/60 w-5 h-5" />
              <span className="text-[10px] uppercase font-bold tracking-[0.1em] text-white/60">Tours</span>
            </div>
            <div className="flex flex-col items-center gap-1 opacity-80">
              <Car className="text-white/60 w-5 h-5" />
              <span className="text-[10px] uppercase font-bold tracking-[0.1em] text-white/60">Transit</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
        <div className="flex gap-2">
          <div className="h-1 w-8 rounded-full bg-white" />
          <div className="h-1 w-2 rounded-full bg-white/30" />
          <div className="h-1 w-2 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
};
