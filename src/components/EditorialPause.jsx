import React from 'react';
import { motion } from 'framer-motion';

export default function EditorialPause({ text }) {
  return (
    <section className="w-full py-40 md:py-60 flex items-center justify-center bg-[#0c0c0c]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-serif italic text-3xl md:text-5xl lg:text-6xl text-white font-light tracking-wide text-center px-6">
          {text}
        </p>
      </motion.div>
    </section>
  );
}
