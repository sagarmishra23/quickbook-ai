import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function TheLab() {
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
    <section className="w-full py-32 bg-[#0c0c0c] border-t border-white/[0.05]">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">The Lab</h2>
            <p className="text-gray-400 font-light">Experiments, physics, and things that just feel good.</p>
          </div>
          <span className="text-[var(--accent-amber)] font-sans text-xs tracking-widest uppercase">
            Interactive Zone
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Experiment 1: Fluid Cursor Box */}
          <div 
            ref={boxRef}
            onMouseMove={handleMouseMove}
            className="h-80 rounded-2xl bg-black border border-white/10 relative overflow-hidden group cursor-crosshair"
          >
            <p className="absolute top-6 left-6 text-white/50 text-sm font-semibold z-20 pointer-events-none">
              01 // Fluid Torch
            </p>
            {/* The Blur Blob */}
            <motion.div 
              className="absolute w-64 h-64 rounded-full bg-[var(--accent-amber)] opacity-60 blur-[60px] md:opacity-0 md:group-hover:opacity-60 transition-opacity duration-300 pointer-events-none z-10"
              animate={{
                x: mousePos.x - 128,
                y: mousePos.y - 128,
              }}
              transition={{ type: "spring", bounce: 0, duration: 0.1 }}
            />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50 z-0 pointer-events-none"></div>
          </div>

          {/* Experiment 2: Physics Tension Switch */}
          <div className="h-80 rounded-2xl bg-[#0f0f0f] border border-white/10 relative flex flex-col items-center justify-center">
            <p className="absolute top-6 left-6 text-white/50 text-sm font-semibold pointer-events-none">
              02 // Physics Toggle
            </p>
            
            <div className="flex gap-12">
              <ToggleSwitch color="#00f0ff" />
              <ToggleSwitch color="var(--accent-amber)" defaultOn={true} />
            </div>
            <p className="mt-8 text-gray-500 text-sm pointer-events-none">Throw the switches (heavy damping)</p>
          </div>

        </div>
      </div>
    </section>
  );
}

// Sub-component for Experiment 2
function ToggleSwitch({ color, defaultOn = false }) {
  const [isOn, setIsOn] = useState(defaultOn);
  
  return (
    <div 
      className="w-20 h-40 rounded-full bg-black border border-white/10 p-2 cursor-pointer flex flex-col justify-between shadow-inner"
      onClick={() => setIsOn(!isOn)}
    >
      <motion.div 
        className="w-full aspect-square rounded-full flex items-center justify-center shadow-lg"
        style={{ backgroundColor: isOn ? color : '#222' }}
        animate={{ 
          y: isOn ? 0 : 125,
          boxShadow: isOn ? `0 0 20px ${color}` : "0 0 0px #000"
        }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 10,
          mass: 1.5
        }}
      >
        <div className="w-1/2 h-1/2 rounded-full bg-white/20"></div>
      </motion.div>
    </div>
  );
}
