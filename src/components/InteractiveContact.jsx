import React, { useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export default function InteractiveContact() {
  return (
    <section className="w-full py-40 bg-[#0c0c0c] flex flex-col items-center text-center relative overflow-hidden" id="contact">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-white/[0.02] rounded-full blur-[80px] pointer-events-none"></div>

      <h2 className="text-4xl md:text-6xl font-bold text-white mb-12 z-10">Have an idea?</h2>
      
      <MagneticButton>
        <span className="relative z-10 px-12 py-6 text-xl font-bold rounded-full bg-white text-black inline-block pointer-events-none">
          Let's Talk
        </span>
      </MagneticButton>

    </section>
  );
}

// Magnetic Button Wrapper
function MagneticButton({ children }) {
  const ref = useRef(null);
  
  // High stiffness spring for snappy return to center
  const x = useSpring(0, { stiffness: 150, damping: 15, mass: 0.5 });
  const y = useSpring(0, { stiffness: 150, damping: 15, mass: 0.5 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Calculate distance from center (max pull is 20px)
    const pullX = (clientX - centerX) * 0.3;
    const pullY = (clientY - centerY) * 0.3;
    
    x.set(pullX);
    y.set(pullY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a 
      href="mailto:sagarmishrasept@gmail.com"
      ref={ref}
      className="relative z-10 cursor-none block rounded-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.a>
  );
}
