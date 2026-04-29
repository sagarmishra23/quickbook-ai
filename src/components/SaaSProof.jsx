import React from 'react';
import { motion } from 'framer-motion';

export default function SaaSProof() {
  return (
    <section className="w-full py-32 md:py-40 px-6 bg-[#050505] border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        
        <motion.div 
          className="flex-1 border-l border-white/10 pl-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <p className="text-3xl font-bold text-white tracking-tight mb-2">1+ Year Industry Experience</p>
          <p className="text-gray-500 font-light">Concentrix</p>
        </motion.div>

        <motion.div 
          className="flex-1 border-l border-white/10 pl-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-3xl font-bold text-white tracking-tight mb-2">Real-world Systems & Operations</p>
          <p className="text-gray-500 font-light">Engineered for scale.</p>
        </motion.div>

        <motion.div 
          className="flex-1 border-l border-white/10 pl-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-3xl font-bold text-white tracking-tight mb-2">Multi-domain Skillset</p>
          <p className="text-gray-500 font-light">UI/UX • Generative AI • WebGL</p>
        </motion.div>

      </div>
    </section>
  );
}
