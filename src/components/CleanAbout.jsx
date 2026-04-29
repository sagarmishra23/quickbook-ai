import React from 'react';
import { motion } from 'framer-motion';

export default function CleanAbout() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="w-full py-40 bg-[#0c0c0c]">
      <div className="max-w-[800px] mx-auto px-6 text-center md:text-left">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-8 font-sans text-2xl md:text-4xl text-gray-400 font-light leading-snug"
        >
          <motion.p variants={item} className="text-white font-medium">
            I’m a UI/UX designer focused on building high-impact digital products.
          </motion.p>
          <motion.p variants={item}>
            With a background in systems and operations, I bring structure, speed, and clarity to every project.
          </motion.p>
          <motion.p variants={item}>
            I combine AI workflows with design thinking to create experiences that perform — not just look good.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
