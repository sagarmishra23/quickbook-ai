import React from 'react';
import { motion } from 'framer-motion';

export default function SaaSHero() {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col justify-center items-center text-center px-6 py-32 md:py-40 bg-[#050505] overflow-hidden">
      
      {/* Subtle Premium Glow / Grain */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, rgba(255, 140, 0, 0.15) 0%, transparent 60%)' }}></div>
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/x-icon;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyBAMAAADsEZWCAAAAGFBMVEUAAAD///////////////////////////8MyvjUAAAACHRSTlMA18//18//1w4bE8sAAAB2SURBVDjLzZHRDYAgDEVbaAMHMIKjcITh/lvUxH5Kq2l/mHw8SNteQoiI6T1nERHzvWcRMaP3zCJiDveMFDFHe0aKmLM9I0XstWeEiPlW/U+U0v1HSmldfaS0Pz1SWp8eKe1Xj5TWq0dK69cjpb3okeK+6hEL3rE3uP9s+nAAAAAASUVORK5CYII=")' }}></div>

      <motion.div 
        className="z-10 max-w-4xl flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1] mb-8">
          I design digital experiences that <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #fff, #94a3b8)' }}>feel alive.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl mb-12">
          UI/UX Designer blending AI, product thinking, and storytelling.
        </p>

        <a href="#contact" className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
          Hire Me
        </a>
      </motion.div>

    </section>
  );
}
