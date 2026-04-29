import React from 'react';
import { motion } from 'framer-motion';

export default function CleanContact() {
  return (
    <section className="w-full py-40 bg-[#0c0c0c] flex flex-col items-center justify-center text-center relative overflow-hidden">
      
      {/* Barely-there glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-[var(--accent-amber)] opacity-[0.04] blur-[100px] pointer-events-none" />

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <a
          href="mailto:sagarmishrasept@gmail.com"
          className="block text-[12vw] lg:text-[10rem] font-black text-white tracking-tighter leading-none hover:text-[var(--accent-amber)] transition-colors duration-300"
        >
          LET'S TALK
        </a>
        <p className="mt-6 text-gray-500 text-sm tracking-widest uppercase">
          Available for UI/UX &amp; AI projects
        </p>
      </motion.div>

    </section>
  );
}
