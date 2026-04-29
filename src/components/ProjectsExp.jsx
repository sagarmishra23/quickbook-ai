import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const projects = [
  {
    title: "Fintech Dashboard",
    problem: "Users abandoned complex onboarding.",
    solution: "Simplified UX with native Bento flow.",
    outcome: "+25% RETENTION",
    color: "var(--accent-orange)",
    bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Cinematic Portfolio",
    problem: "Flat design fails to engage elite clients.",
    solution: "WebGL physics & scroll storytelling.",
    outcome: "3X FASTER INTERVIEWS",
    color: "var(--accent-red)",
    bgImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
  },
  {
    title: "AI-Driven Campaign",
    problem: "Paid social budgets maxed out on video.",
    solution: "Instant localized scripts via AI Flow.",
    outcome: "-45% CPA",
    color: "#00f0ff",
    bgImage: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop"
  }
];

const ProjectScene = ({ project }) => {
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Crossfade logic: View 1 fades out by 40% scroll. View 2 fades in by 60%.
  const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const detailsOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
  const detailsY = useTransform(scrollYProgress, [0.4, 0.6], [50, 0]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative w-full h-[200vh] snap-start">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center">
        
        {/* Immersive Background */}
        <motion.img 
          src={project.bgImage} 
          style={{ scale: backgroundScale }}
          className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-screen opacity-30 z-0" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black z-0"></div>

        {/* View 1: Entry Impact */}
        <motion.div 
          style={{ opacity: titleOpacity }} 
          className="absolute z-10 flex flex-col items-center text-center px-6 w-full"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">{project.title}</h2>
          <p 
             className="text-6xl md:text-[8rem] font-black text-transparent bg-clip-text leading-none drop-shadow-[0_0_50px_rgba(255,255,255,0.2)]"
             style={{ backgroundImage: `linear-gradient(to bottom, #fff, ${project.color})` }}
          >
            {project.outcome}
          </p>
        </motion.div>

        {/* View 2: Inside Scroll Logic */}
        <motion.div 
          style={{ opacity: detailsOpacity, y: detailsY }} 
          className="absolute z-20 flex flex-col items-center text-center px-6 w-full max-w-3xl"
        >
          <div className="space-y-8 glass-panel p-10 border border-white/5 bg-black/40 backdrop-blur-xl">
            <div className="flex flex-col items-center gap-2">
              <span className="text-red-400 font-black text-2xl">🚨</span>
              <p className="text-xl md:text-2xl font-light text-gray-300">{project.problem}</p>
            </div>
            <div className="h-px w-24 bg-white/10 mx-auto"></div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-yellow-400 font-black text-2xl">⚡</span>
              <p className="text-xl md:text-2xl font-medium text-white">{project.solution}</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default function ProjectsExp() {
  return (
    <div className="w-full relative bg-black z-10" id="projects">
      {projects.map((project, idx) => (
        <ProjectScene key={idx} project={project} />
      ))}
    </div>
  );
}
