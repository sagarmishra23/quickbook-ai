import React from 'react';
import { motion } from 'framer-motion';

export default function EditorialManifesto() {
  return (
    <section className="w-full py-40 bg-[#0c0c0c] flex items-center justify-center relative overflow-hidden">
      
      <div className="max-w-[1200px] w-full mx-auto px-6 md:px-12 relative z-10 flex flex-col">
        
        {/* Abstract offset label */}
        <motion.div 
          className="mb-20 md:ml-auto md:mr-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="font-sans text-xs tracking-[0.25em] text-gray-500 uppercase border-b border-gray-700 pb-2">
            The Manifesto
          </span>
        </motion.div>

        {/* Large Typography Art block */}
        <motion.div 
          className="max-w-4xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-3xl md:text-5xl lg:text-7xl font-sans font-bold leading-[1.1] text-gray-300 tracking-tight">
            Design isn't just about making things look pretty. It is about <span className="font-serif italic font-light text-white">controlling</span> the visual narrative, ensuring that every interaction has an <span className="text-[var(--accent-amber)] font-serif italic">impact.</span>
          </p>
        </motion.div>

      </div>
    </section>
  );
}
