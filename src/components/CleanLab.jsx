import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function CleanLab() {
  const boxRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 150, y: 150 });

  const handleMouseMove = (e) => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section className="w-full py-20 bg-[#0c0c0c] border-t border-white/[0.05]">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 mb-8 px-4">
          <span>_LABORATORY</span>
          <span>FLUID DYNAMICS ENGINE</span>
        </div>

        {/* Tiny, minimal footnote experiment */}
        <div 
          ref={boxRef}
          onMouseMove={handleMouseMove}
          className="w-full h-40 rounded bg-black border border-white/[0.08] relative overflow-hidden group cursor-crosshair max-w-4xl mx-auto"
        >
          {/* The Blur Blob */}
          <motion.div 
            className="absolute w-32 h-32 rounded-full bg-white opacity-[0.05] blur-[40px] md:opacity-0 md:group-hover:opacity-[0.15] transition-opacity duration-300 pointer-events-none z-10"
            animate={{
              x: mousePos.x - 64,
              y: mousePos.y - 64,
            }}
            transition={{ type: "tween", ease: "linear", duration: 0 }}
          />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30 z-0 pointer-events-none"></div>
          
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20">
            <span className="text-white/20 text-xs tracking-widest uppercase">Interact</span>
          </div>
        </div>

      </div>
    </section>
  );
}
