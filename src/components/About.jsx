import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="relative w-full h-screen snap-start flex flex-col items-center justify-center overflow-hidden bg-black text-center px-6">
      
      {/* 1. "Most digital products feel lifeless." */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: [0, 1, 1, 0], scale: [0.95, 1, 1, 1.05] }}
        viewport={{ margin: "-100px", once: false, amount: 0.5 }}
        transition={{ duration: 4, times: [0, 0.2, 0.8, 1], ease: "easeInOut" }}
      >
        <h2 className="text-3xl md:text-5xl font-light text-gray-500 tracking-wide">
          Most digital products feel <span className="text-gray-700 italic">lifeless.</span>
        </h2>
      </motion.div>

      {/* 2. "I changed that." */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center z-10 mix-blend-screen"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: [0, 0, 1, 1], filter: ["blur(20px)", "blur(10px)", "blur(0px)", "blur(0px)"] }}
        viewport={{ margin: "-100px", once: false, amount: 0.5 }}
        transition={{ duration: 4, times: [0, 0.6, 0.8, 1], ease: "easeOut" }}
      >
        {/* Massive glowing orb behind text to simulate the shift */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--accent-orange)] rounded-full blur-[120px] opacity-20"></div>
        
        <h2 className="text-5xl md:text-8xl font-black text-transparent bg-clip-text drop-shadow-[0_0_50px_rgba(255,255,255,0.2)] tracking-tighter" style={{ backgroundImage: 'linear-gradient(to bottom, #fff, #94a3b8)' }}>
          I changed that.
        </h2>
      </motion.div>

    </section>
  );
}
