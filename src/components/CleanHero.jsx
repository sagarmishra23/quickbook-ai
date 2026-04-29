import React from 'react';
import { motion } from 'framer-motion';

export default function CleanHero() {
  return (
    <section className="relative w-full h-[90vh] bg-[#0c0c0c] flex items-center justify-center overflow-hidden">
      
      {/* Hyper-restrained glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-white opacity-[0.02] blur-[100px] pointer-events-none z-0" />
      
      <div className="relative z-10 text-center px-6 flex flex-col items-center">
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-sans font-bold text-white tracking-[-0.02em] leading-[1.1] max-w-[900px]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          I design digital experiences that feel alive.
        </motion.h1>
      </div>

    </section>
  );
}
