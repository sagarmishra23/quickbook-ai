import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function EditorialProjects() {
  
  return (
    <section className="w-full bg-[#0c0c0c] flex flex-col gap-32 md:gap-60 py-20 overflow-hidden">
      
      {/* 
        ==================================================
        PROJECT 1: The Cinematic Splash (Edge to Edge)
        ==================================================
      */}
      <div className="relative w-full h-[90vh] md:h-screen">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
            alt="Fintech Dashboard" 
            className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent"></div>
        </div>
        
        <div className="absolute bottom-12 left-6 md:bottom-24 md:left-24 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <p className="font-sans text-xs tracking-[0.2em] text-white uppercase mb-4 border-l-2 border-[var(--accent-amber)] pl-3">
              01 — Fintech / Dashboard
            </p>
            <h3 className="font-sans text-5xl md:text-8xl font-black text-white tracking-tighter mb-2">
              <span className="text-[var(--accent-amber)]">+25%</span> Retention
            </h3>
            <p className="font-serif italic text-2xl md:text-3xl text-gray-300">
              Simplified complex onboarding flows via native Bento architectures.
            </p>
          </motion.div>
        </div>
      </div>

      {/* 
        ==================================================
        PROJECT 2: The Structured Column
        ==================================================
      */}
      <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-0 items-center">
          
          <motion.div 
            className="md:col-span-5 md:col-start-2 order-2 md:order-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <p className="font-sans text-xs tracking-[0.2em] text-gray-500 uppercase mb-8">
              02 — Motion / Branding
            </p>
            <h3 className="font-sans text-4xl md:text-6xl font-bold text-white leading-none mb-6">
              Cinematic <br/><span className="font-serif italic font-light">Storytelling</span>
            </h3>
            <p className="text-gray-400 font-light mb-8 max-w-sm">
              Replaced flat designs with immersive narrative flows to engage elite recruiters.
            </p>
            <p className="font-sans font-black text-4xl md:text-5xl text-[var(--accent-amber)] tracking-tighter">
              3X FASTER
            </p>
            <p className="font-sans text-xs tracking-widest uppercase text-gray-500 mt-2">
              Interview Conversions
            </p>
          </motion.div>

          <motion.div 
            className="md:col-span-4 md:col-start-8 order-1 md:order-2"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2 }}
          >
             <div className="w-full aspect-[3/4] overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
                 alt="Cinematic Portfolio"
                 className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 grayscale opacity-80"
               />
             </div>
          </motion.div>
          
        </div>
      </div>

      {/* 
        ==================================================
        PROJECT 3: The Overlap / Chaos (Bleeding text over image)
        ==================================================
      */}
      <div className="w-full relative mt-20 pb-40">
        <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12 relative h-[80vh] flex items-center">
          
          {/* Shifted Landscape Image */}
          <motion.div 
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[85%] md:w-[60%] h-[60vh] overflow-hidden z-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop" 
              alt="AI Flow"
              className="w-full h-full object-cover grayscale opacity-40 mix-blend-screen"
            />
          </motion.div>

          {/* Overlapping Typography */}
          <motion.div 
            className="relative z-10 w-full"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            <p className="font-sans text-xs tracking-[0.2em] text-[var(--accent-amber)] uppercase mb-4 pl-1">
              03 — AI / Automation
            </p>
            {/* The words deliberately bleed over the image */}
            <h3 className="text-6xl md:text-[10rem] font-sans font-black text-white tracking-tighter leading-[0.8] mix-blend-difference drop-shadow-2xl">
              AI FLOW <br/>
              <span className="font-serif italic font-light text-gray-300 mix-blend-normal">-45% CPA</span>
            </h3>
            <p className="mt-8 font-sans text-white text-lg max-w-sm bg-black/50 p-6 backdrop-blur-md border border-white/10">
              Generated instant, localized scripts via native AI pipelines.
            </p>
          </motion.div>

        </div>
      </div>

    </section>
  );
}
