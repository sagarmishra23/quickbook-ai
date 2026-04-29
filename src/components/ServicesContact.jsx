import React from 'react';
import { motion } from 'framer-motion';

export default function ServicesContact() {
  return (
    <section className="relative w-full h-screen snap-start flex flex-col items-center justify-center overflow-hidden bg-black text-center px-6" id="contact">
      
      {/* Absolute dark overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-t from-black via-black/90 to-transparent"></div>

      <motion.div 
        className="max-w-4xl z-10 relative flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-12 text-transparent bg-clip-text leading-tight tracking-tight" style={{ backgroundImage: 'linear-gradient(to right, #94a3b8, #fff)' }}>
          Let's build something <br />
          <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">people remember.</span>
        </h2>
        
        <button className="px-12 py-5 text-lg md:text-xl font-bold bg-white text-black hover:bg-[var(--accent-orange)] hover:text-white hover:scale-105 hover:drop-shadow-[0_0_30px_var(--accent-orange)] transition-all duration-500 rounded-full">
          Start a Project
        </button>

        <div className="mt-20 flex gap-8 text-sm font-bold tracking-widest uppercase text-gray-500">
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Behance</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
      </motion.div>

    </section>
  );
}
