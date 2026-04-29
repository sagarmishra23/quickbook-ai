import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const skills = [
  "UI/UX Design", "Framer Motion", "React & React Three Fiber", "Creative Direction",
  "Tailwind CSS", "Interaction Design", "GSAP & WebGL", "Generative AI", "Wireframing",
  "Product Strategy", "Figma Prototyping", "A/B Testing"
];

export default function InteractiveSkills() {
  const containerRef = useRef(null);

  const springConfig = { stiffness: 120, damping: 14 };

  return (
    <section className="w-full py-32 bg-[#0c0c0c] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">The Toolkit</h2>
        <p className="text-gray-400 font-light mb-16">Grab and drag the tags. They snap back.</p>

        <div 
          ref={containerRef}
          className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
        >
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              drag
              dragConstraints={containerRef}
              dragElastic={0.4}
              whileDrag={{ scale: 1.1, zIndex: 50, rotate: idx % 2 === 0 ? 3 : -3 }}
              transition={springConfig}
              className="px-6 py-3 rounded-full bg-white/[0.03] border border-white/10 text-white font-medium cursor-grab active:cursor-grabbing hover:bg-white/[0.08]"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
