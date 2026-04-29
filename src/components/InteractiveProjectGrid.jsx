import React from 'react';
import { motion } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

const projects = [
  {
    title: "Fintech Dashboard",
    metric: "+25% RETENTION",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    colSpan: "md:col-span-2"
  },
  {
    title: "AI Automation",
    metric: "-45% CPA",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop",
    colSpan: "md:col-span-1"
  },
  {
    title: "Cinematic Portfolio",
    metric: "3X ENGAGEMENT",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    colSpan: "md:col-span-1"
  },
  {
    title: "B2B SaaS Growth",
    metric: "$2M PIPELINE",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    colSpan: "md:col-span-2"
  }
];

export default function InteractiveProjectGrid() {
  const { setCursorState } = useCursor();

  return (
    <section className="w-full py-32 px-6 bg-[#0c0c0c]">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-16">Selected Work.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              className={`relative overflow-hidden rounded-2xl bg-white/[0.02] border border-white/[0.05] group cursor-none ${proj.colSpan}`}
              style={{ minHeight: '400px' }}
              onMouseEnter={() => setCursorState('project')}
              onMouseLeave={() => setCursorState('default')}
              whileHover="hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              {/* Layer 1: Base Image (Zoom on hover) */}
              <motion.img 
                src={proj.image} 
                alt={proj.title}
                className="absolute inset-0 w-full h-full object-cover z-0 grayscale"
                variants={{
                  hover: { scale: 1.05, grayscale: "0%" }
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />

              {/* Layer 2: Dark Overlay */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/30 transition-colors duration-500 z-10"></div>
              
              {/* Layer 3: Content (Slide-up) */}
              <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                <motion.div
                  variants={{
                    hover: { y: -10 }
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <h3 className="text-3xl font-bold text-white mb-2">{proj.title}</h3>
                  <motion.p 
                    className="text-4xl lg:text-5xl font-black text-[var(--accent-amber)] tracking-tighter drop-shadow-md"
                    variants={{
                      hover: { opacity: 1, y: 0 }
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
                  >
                    {proj.metric}
                  </motion.p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
