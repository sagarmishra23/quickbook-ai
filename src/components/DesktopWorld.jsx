import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

const worldData = [
  {
    id: "entry",
    label: "Explore",
    title: "I Design Digital Experiences That Feel Alive.",
    type: "hero",
    color: "var(--accent-orange)",
    x: 10,
    y: 50
  },
  {
    id: "p1",
    label: "Project 1",
    title: "Fintech Dashboard",
    metric: "+25% RETENTION",
    problem: "🚨 Users abandoned complex onboarding.",
    solution: "⚡ Simplified UX with native Bento flow.",
    color: "#00f0ff",
    bg: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    type: "project",
    x: 28,
    y: 35
  },
  {
    id: "p2",
    label: "Project 2",
    title: "Cinematic Portfolio",
    metric: "3X FASTER INTERVIEWS",
    problem: "🚨 Flat design fails to engage elite clients.",
    solution: "⚡ WebGL physics & scroll storytelling.",
    color: "var(--accent-red)",
    bg: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    type: "project",
    x: 48,
    y: 65
  },
  {
    id: "p3",
    label: "Project 3",
    title: "AI-Driven Campaign",
    metric: "-45% CPA",
    problem: "🚨 Paid social budgets maxed out.",
    solution: "⚡ Instant scripts via AI Flow.",
    color: "#ffabf3",
    bg: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop",
    type: "project",
    x: 65,
    y: 30
  },
  {
    id: "logic",
    label: "About Me",
    title: "Execution, Not Just Theory.",
    metric: "I design outcomes.",
    problem: "Blending logic and aesthetics to shift metrics permanently.",
    type: "logic",
    color: "var(--accent-orange)",
    x: 82,
    y: 60
  },
  {
    id: "contact",
    label: "Contact",
    title: "Let's build something people remember.",
    type: "contact",
    color: "#fff",
    x: 95,
    y: 50
  }
];

export default function DesktopWorld() {
  const [selectedId, setSelectedId] = useState(null);
  const targetRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Maps vertical scroll [0, 1] to moving a 300vw container completely offscreen left
  const xTranslate = useTransform(scrollYProgress, [0, 1], ["0%", "-66.6%"]);

  const activeNode = worldData.find(n => n.id === selectedId);

  return (
    <div ref={targetRef} className="relative h-[500vh] w-full z-10">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        
        {/* Onboarding Cue */}
        <motion.div 
          className="absolute bottom-10 left-10 text-white z-50 flex items-center gap-4 bg-black/50 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 pointer-events-none"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <span className="font-bold tracking-widest uppercase text-sm">Scroll to explore</span>
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
              <ArrowRight size={18} className="text-[var(--accent-orange)]" />
          </motion.div>
        </motion.div>

        {/* The Mapped Coordinate Space */}
        <motion.div 
          style={{ x: xTranslate }}
          className="absolute top-0 left-0 w-[300vw] h-full flex items-center"
        >
          {/* Path Connection Line (Subtle Constellation string) */}
          <svg className="absolute w-full h-full pointer-events-none z-0" style={{ overflow: "visible" }}>
            <motion.path 
              d={`M ${worldData[0].x}vw ${worldData[0].y}vh C ${worldData[1].x}vw ${worldData[0].y}vh, ${worldData[0].x}vw ${worldData[1].y}vh, ${worldData[1].x}vw ${worldData[1].y}vh C ${worldData[2].x}vw ${worldData[1].y}vh, ${worldData[1].x}vw ${worldData[2].y}vh, ${worldData[2].x}vw ${worldData[2].y}vh C ${worldData[3].x}vw ${worldData[2].y}vh, ${worldData[2].x}vw ${worldData[3].y}vh, ${worldData[3].x}vw ${worldData[3].y}vh C ${worldData[4].x}vw ${worldData[3].y}vh, ${worldData[3].x}vw ${worldData[4].y}vh, ${worldData[4].x}vw ${worldData[4].y}vh L ${worldData[5].x}vw ${worldData[5].y}vh`}
              fill="transparent"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="2"
              strokeDasharray="10 10"
            />
          </svg>

          {/* Render Constellation Nodes */}
          {worldData.map((node) => (
            <motion.div
              key={node.id}
              layoutId={`node-${node.id}`}
              onClick={() => setSelectedId(node.id)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 glass-panel p-6 flex flex-col items-center justify-center rounded-full hover:scale-110 transition-transform cursor-pointer border border-white/10 group z-10"
            >
              <div 
                 className="w-20 h-20 rounded-full mb-3 shadow-2xl relative"
                 style={{ backgroundColor: 'rgba(0,0,0,0.5)', border: `2px solid ${node.color}` }}
              >
                 {/* Glowing depth effect */}
                 <div className="absolute inset-0 rounded-full blur-[20px] opacity-50 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: node.color }}></div>
                 {/* Subtle pulse core */}
                 <motion.div 
                   className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full"
                   style={{ backgroundColor: node.color }}
                   animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                   transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                 ></motion.div>
              </div>
              <span className="font-bold tracking-widest uppercase text-xs text-white drop-shadow-md bg-black/40 px-3 py-1 rounded-full whitespace-nowrap">
                {node.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* The Explosion / Overlay Experience */}
        <AnimatePresence>
          {selectedId && (
            <motion.div
              layoutId={`node-${selectedId}`}
              className="fixed inset-0 z-[100] bg-black text-white overflow-hidden flex flex-col"
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-8 right-8 z-50 w-12 h-12 rounded-full border border-white/20 bg-black/50 backdrop-blur-md flex items-center justify-center hover:bg-white hover:text-black transition-colors"
              >
                <X size={24} />
              </button>

              {/* Immersive View Types */}
              {activeNode.type === 'hero' && (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-10 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-[var(--bg-deep)] to-black opacity-80 z-0"></div>
                  <h1 className="text-5xl md:text-8xl font-black z-10 leading-none tracking-tighter" style={{ backgroundImage: `linear-gradient(to right, #fff, ${activeNode.color})`, WebkitBackgroundClip: "text", color: "transparent" }}>
                    {activeNode.title}
                  </h1>
                  <p className="mt-8 text-xl font-light text-gray-400 z-10">You've entered the Sky World.</p>
                </div>
              )}

              {activeNode.type === 'project' && (
                <div className="w-full h-full relative flex items-center justify-center">
                   <img src={activeNode.bg} className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale mix-blend-screen z-0" />
                   <div className="absolute inset-0 bg-black/40 z-0"></div>
                   
                   <div className="z-10 flex flex-col items-center text-center max-w-4xl p-6">
                      <h2 className="text-4xl md:text-5xl font-bold mb-4">{activeNode.title}</h2>
                      <p className="text-6xl md:text-9xl font-black mb-12 drop-shadow-[0_0_40px_rgba(255,255,255,0.2)]" style={{ color: activeNode.color }}>{activeNode.metric}</p>
                      <div className="glass-panel p-8 md:p-12 w-full flex flex-col gap-8 bg-black/60 backdrop-blur-2xl border-white/10">
                         <p className="text-2xl md:text-3xl font-light text-gray-300">{activeNode.problem}</p>
                         <div className="w-20 h-px bg-white/20 mx-auto"></div>
                         <p className="text-2xl md:text-3xl font-medium text-white">{activeNode.solution}</p>
                      </div>
                   </div>
                </div>
              )}

              {activeNode.type === 'logic' && (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-10">
                  <div className="absolute inset-0" style={{ background: `radial-gradient(circle at center, ${activeNode.color}22 0%, black 70%)` }}></div>
                  <h2 className="text-4xl text-gray-400 font-light mb-4 z-10">{activeNode.title}</h2>
                  <p className="text-7xl font-black text-white z-10 drop-shadow-lg">{activeNode.metric}</p>
                  <p className="mt-10 text-xl text-gray-300 max-w-2xl z-10">{activeNode.problem}</p>
                </div>
              )}

              {activeNode.type === 'contact' && (
                 <div className="w-full h-full flex flex-col items-center justify-center text-center p-10">
                    <h2 className="text-5xl md:text-7xl font-bold mb-10 text-white">{activeNode.title}</h2>
                    <button className="px-10 py-5 text-xl font-bold bg-white text-black rounded-full hover:scale-105 transition-transform" style={{ boxShadow: `0 0 30px ${activeNode.color}55` }}>
                      Start a Project
                    </button>
                 </div>
              )}

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
