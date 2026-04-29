import React from 'react';
import { motion } from 'framer-motion';

export default function WhyHireMe() {
  const words1 = "I don't just design interfaces.".split(" ");
  const words2 = "I design outcomes.".split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative w-full h-screen snap-start flex flex-col items-center justify-center overflow-hidden bg-black text-center px-6" id="logic">
      
      {/* Background glow logic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] opacity-30 pointer-events-none"></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "-100px" }}
        className="max-w-4xl z-10"
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-gray-500 mb-4 leading-tight tracking-tight">
          {words1.map((word, i) => (
            <motion.span key={i} variants={wordVariants} className="inline-block mr-3 md:mr-4">
              {word}
            </motion.span>
          ))}
        </h2>
        
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]">
          {words2.map((word, i) => (
            <motion.span key={i} variants={wordVariants} className="inline-block mr-4 md:mr-6">
              {word}
            </motion.span>
          ))}
        </h2>

        <motion.p 
          className="mt-16 text-xl md:text-2xl text-gray-400 font-light"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          I combine AI, UX, and storytelling to build products people remember.
        </motion.p>
      </motion.div>

    </section>
  );
}
