import React from 'react';
import { motion } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

const projects = [
  {
    title: "Fintech Dashboard",
    metric: "+25% RETENTION",
    padding: "py-40",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "AI Pipeline Automation",
    metric: "-45% CPA",
    padding: "py-32",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop",
  },
  {
    title: "Cinematic Portfolio",
    metric: "3X ENGAGEMENT",
    padding: "py-48",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
  }
];

export default function CleanProjects() {
  const { setCursorState } = useCursor();

  return (
    <section className="w-full bg-[#0c0c0c]">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {projects.map((proj, idx) => (
          <div key={idx} className={`w-full ${proj.padding}`}>
            <motion.div
              className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-md cursor-none group"
              onMouseEnter={() => setCursorState('project')}
              onMouseLeave={() => setCursorState('default')}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              
              {/* Massive Image Base */}
              <motion.img 
                src={proj.image} 
                alt={proj.title}
                className="absolute inset-0 w-full h-full object-cover z-0 grayscale"
                variants={{
                  hover: { scale: 1.03, grayscale: "0%" }
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />

              {/* Dark Overlay Base */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300 z-10"></div>
              
              {/* Central Dominant Content — CSS group-hover for reliability */}
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-8 pointer-events-none">
                <div className="translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out text-center">
                  <p className="font-sans text-base md:text-lg text-white/60 uppercase tracking-[0.2em] font-medium mb-3">
                    {proj.title}
                  </p>
                  <h3 
                    className="text-5xl md:text-8xl lg:text-9xl font-black text-[var(--accent-amber)] tracking-tighter leading-none"
                    style={{ textShadow: "0 0 60px rgba(255, 140, 0, 0.5)" }}
                  >
                    {proj.metric}
                  </h3>
                </div>
              </div>

            </motion.div>
          </div>
        ))}

      </div>
    </section>
  );
}
