import React from 'react';
import { motion } from 'framer-motion';

export default function SaaSContact() {
  return (
    <section className="w-full py-32 md:py-40 px-6 bg-[#050505] relative overflow-hidden" id="contact">
      
      {/* Background glow for depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-12 drop-shadow-md">
          Let's build something people remember.
        </h2>
        
        <button className="px-12 py-5 text-lg font-bold bg-white text-black hover:bg-gray-200 transition-colors rounded-full shadow-[0_0_30px_rgba(255,255,255,0.1)]">
          Start a Project
        </button>

        <div className="mt-20 flex gap-8 text-sm font-semibold tracking-widest uppercase text-gray-500">
          <a href="#" className="hover:text-white transition-colors border-b border-transparent hover:border-white">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors border-b border-transparent hover:border-white">Behance</a>
          <a href="#" className="hover:text-white transition-colors border-b border-transparent hover:border-white">Twitter</a>
        </div>
      </motion.div>
    </section>
  );
}
