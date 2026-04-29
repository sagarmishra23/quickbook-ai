import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "Fintech Dashboard",
    metric: "+25% RETENTION",
    description: "Simplified complex onboarding flows via native Bento architectures.",
    tags: ["UI/UX", "Dashboard", "Product Design"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    color: "#ff8c00"
  },
  {
    title: "Cinematic Portfolio",
    metric: "3X FASTER INTERVIEWS",
    description: "Replaced flat designs with immersive storytelling to engage elite recruiters.",
    tags: ["WebGL", "Motion", "Engineering"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    color: "#f63a3a"
  },
  {
    title: "AI-Driven Campaign",
    metric: "-45% CPA",
    description: "Generated instant, localized scripts via native AI Flow pipelines.",
    tags: ["AI", "Marketing", "Automation"],
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop",
    color: "#00f0ff"
  }
];

export default function SaaSProjects() {
  return (
    <section className="w-full py-32 md:py-40 bg-[#050505]">
      
      <div className="max-w-6xl mx-auto px-6 mb-24">
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">Case Studies.</h2>
        <p className="text-gray-400 text-lg md:text-xl font-light">Solutions that shift business metrics.</p>
      </div>

      <div className="w-full space-y-40">
        {projects.map((proj, idx) => {
          const isEven = idx % 2 === 0;
          
          return (
            <div key={idx} className={`max-w-7xl mx-auto px-6 flex flex-col gap-12 lg:gap-20 items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
              
              {/* Text Block */}
              <motion.div 
                className="w-full lg:w-5/12 flex flex-col justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">{proj.title}</h3>
                
                <div className="mb-6">
                  <span className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2 block">The Outcome</span>
                  <p className="text-5xl lg:text-6xl font-black tracking-tighter" style={{ color: proj.color }}>
                    {proj.metric}
                  </p>
                </div>
                
                <p className="text-lg text-gray-400 font-light leading-relaxed mb-10">
                  {proj.description}
                </p>
                
                <div className="flex flex-wrap gap-3">
                  {proj.tags.map(tag => (
                    <span key={tag} className="px-4 py-1.5 rounded-full text-xs font-semibold text-gray-300 border border-white/[0.08] bg-white/[0.02]">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Visual Block */}
              <motion.div 
                className="w-full lg:w-7/12 relative group perspective-1000"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                {/* Floating Product Image with 1deg tilt */}
                 <div 
                   className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/[0.08] shadow-[0_30px_60px_rgba(0,0,0,0.6)] transition-transform duration-700 hover:rotate-0"
                   style={{ transform: isEven ? 'rotateY(-2deg) rotateX(2deg)' : 'rotateY(2deg) rotateX(2deg)' }}
                 >
                   <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                   <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                 </div>
              </motion.div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
