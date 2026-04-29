import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full h-screen snap-start flex flex-col items-center justify-center overflow-hidden">
      
      {/* Absolute dark overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{ background: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(5, 10, 20, 0.95))' }}></div>

      <div className="max-w-5xl z-10 relative text-center px-6">
        
        {/* Phase 1: 1-2s -> "Not just design..." */}
        <motion.p 
          className="text-xl md:text-3xl text-gray-400 font-light tracking-widest uppercase mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
        >
          Not just design. <span className="text-white font-medium">An experience.</span>
        </motion.p>
        
        {/* Phase 2: 2-3s -> Big Headline */}
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-[6rem] font-bold text-white leading-tight tracking-tighter"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1.5, ease: "easeOut" }}
        >
          I Design Digital <br />
          <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #fff, var(--accent-orange))' }}>
            Experiences That Feel 
          </span>
          <span className="ml-4 text-[var(--accent-orange)] inline-flex drop-shadow-[0_0_40px_var(--accent-orange)] animate-pulse">
            Alive.
          </span>
        </motion.h1>

      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5, y: [0, 10, 0] }}
        transition={{ delay: 4, duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-xs tracking-[0.3em] uppercase mb-4 text-[#94a3b8]">Begin</span>
        <ArrowDown size={20} className="text-gray-400" />
      </motion.div>

    </section>
  );
}
