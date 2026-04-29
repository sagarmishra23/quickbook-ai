import React from 'react';
import { motion } from 'framer-motion';

export default function EditorialHero() {
  return (
    <section className="relative w-full h-screen bg-[#0c0c0c] overflow-hidden flex items-center">
      
      {/* Ghost Typography Layer */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0">
        <h1 className="text-[25vw] font-black text-white opacity-[0.03] blur-[4px] tracking-tighter leading-none">
          ALIVE
        </h1>
      </div>

      {/* Main Content - Asymmetrical Imbalance */}
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-20">
        
        {/* Left Typography Block */}
        <motion.div 
          className="md:col-span-8 md:col-start-2 relative z-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-sans text-sm tracking-[0.2em] text-[var(--accent-amber)] uppercase mb-6 pl-2">
            01 — Portfolio
          </p>
          <h2 className="text-5xl md:text-7xl lg:text-9xl font-sans tracking-tighter leading-[0.9] text-white">
            I design <br/>
            <span className="font-serif italic font-light tracking-wide text-gray-300 ml-12 md:ml-24">experiences</span> <br/>
            that feel <span className="font-serif italic text-white pr-4">alive.</span>
          </h2>
        </motion.div>

        {/* Right Info Box overlapping the space */}
        <motion.div 
          className="md:col-span-3 md:col-start-9 md:-ml-12 mt-12 md:mt-0 flex flex-col justify-end h-full z-10"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-sans text-lg font-light text-gray-400 leading-relaxed border-l border-white/20 pl-6 py-2">
            UI/UX Designer blending the precision of product thinking with the emotion of visual storytelling.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
