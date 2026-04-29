import React from 'react';
import useDeviceDetect from '../hooks/useDeviceDetect';
import { PenTool, Brain, Share2, Server } from 'lucide-react';

export default function SkillsGrid() {
  const { isMobile } = useDeviceDetect();

  return (
    <section className="adaptive-container py-24 z-10 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Core Capabilities</h2>
        
        {/* Bento Grid layout using CSS Grid */}
        <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3 auto-rows-[250px]'}`}>
          
          {/* Design & UI/UX - Large Card */}
          <div className="glass-panel p-8 group relative overflow-hidden md:col-span-2 lg:col-span-2 lg:row-span-2 hover:-translate-y-1 transition-transform duration-300">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[var(--bg-mid)] to-transparent opacity-80 z-0"></div>
            <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:opacity-20 transition-opacity">
              <PenTool size={200} color="var(--accent-orange)" />
            </div>
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 backdrop-blur-md border border-white/10">
                  <PenTool size={32} color="var(--accent-orange)" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Design & UI/UX</h3>
                <p className="text-[#94a3b8] text-lg max-w-sm mb-6">
                  Crafting modern, intuitive, and high-converting interfaces using industry-standard systems.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {['Wireframing', 'Prototyping', 'Design Systems', 'Figma', 'Bento Layouts'].map(skill => (
                  <li key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full font-medium text-sm">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech & Tools */}
          <div className="glass-panel p-8 group relative overflow-hidden hover:-translate-y-1 transition-transform duration-300 lg:row-span-1">
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <Server className="text-[#00f0ff]" />
                <h3 className="text-xl font-bold">Tech & Tools</h3>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></div> Excel / MS Office</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></div> LAN, WAN, DHCP</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></div> .NET / Angular Basics</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-orange)]"></div> Webflow / React</li>
              </ul>
            </div>
          </div>

          {/* Marketing */}
          <div className="glass-panel p-8 group relative overflow-hidden hover:-translate-y-1 transition-transform duration-300 lg:row-span-1">
             <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <Share2 className="text-[#ffabf3]" />
                <h3 className="text-xl font-bold">Digital Marketing</h3>
              </div>
              <ul className="flex flex-wrap gap-2 text-sm text-gray-300">
                <li className="px-3 py-1.5 bg-[#141c3a] rounded-md border border-white/5">YouTube Strategy</li>
                <li className="px-3 py-1.5 bg-[#141c3a] rounded-md border border-white/5">UGC Ads</li>
                <li className="px-3 py-1.5 bg-[#141c3a] rounded-md border border-white/5">Social Growth</li>
                <li className="px-3 py-1.5 bg-[#141c3a] rounded-md border border-white/5">Content Mapping</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
