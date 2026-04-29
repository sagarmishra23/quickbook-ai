import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function InteractiveHero() {
  const [isHoveringAlive, setIsHoveringAlive] = useState(false);

  return (
    <section className="relative w-full h-screen bg-[#0c0c0c] flex items-center justify-center overflow-hidden">
      
      {/* Background Reactive Glow Mask */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none z-0"
        animate={{ 
           backgroundColor: isHoveringAlive ? "rgba(255, 140, 0, 0.15)" : "rgba(255, 255, 255, 0.03)",
           scale: isHoveringAlive ? 1.2 : 1
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50 z-0 pointer-events-none"></div>

      <div className="relative z-10 text-center max-w-5xl px-6">
        <motion.p 
          className="text-[var(--accent-amber)] tracking-[0.3em] text-sm uppercase mb-8 font-semibold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Creative Developer • Product Designer
        </motion.p>
        
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[1.1]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          I design digital experiences <br /> that feel{' '}
          <motion.span
            className="inline-block relative cursor-crosshair text-white transition-colors duration-300"
            onMouseEnter={() => setIsHoveringAlive(true)}
            onMouseLeave={() => setIsHoveringAlive(false)}
            animate={{ 
              color: isHoveringAlive ? "var(--accent-amber)" : "#ffffff",
              scale: isHoveringAlive ? 1.05 : 1,
              textShadow: isHoveringAlive ? "0 0 30px rgba(255,140,0,0.6)" : "0 0 0px rgba(0,0,0,0)"
            }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            alive.
          </motion.span>
        </motion.h1>
      </div>

    </section>
  );
}
