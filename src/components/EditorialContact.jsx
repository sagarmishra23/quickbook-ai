import React from 'react';
import { motion } from 'framer-motion';

export default function EditorialContact() {
  return (
    <section className="w-full relative bg-[#0c0c0c] pt-20 pb-40 overflow-hidden flex flex-col items-center justify-center">
      
      {/* Accent glow behind CTA */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent-amber)] opacity-[0.05] rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        className="text-center relative z-10 w-full px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-sans text-xs tracking-[0.3em] text-gray-500 uppercase mb-8">
          Initiate
        </p>
        
        {/* Massive Let's Talk */}
        <h2 className="text-[12vw] md:text-[10vw] font-sans font-black text-white leading-none tracking-tighter hover:text-[var(--accent-amber)] transition-colors duration-500 cursor-pointer">
          LET'S TALK
        </h2>
        
        <div className="mt-12">
          <a href="mailto:sagarmishrasept@gmail.com" className="font-serif italic text-2xl md:text-3xl text-gray-300 hover:text-white border-b border-gray-700 hover:border-white transition-all duration-300 pb-2">
            sagarmishrasept@gmail.com
          </a>
        </div>
      </motion.div>

    </section>
  );
}
