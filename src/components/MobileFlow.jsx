import React from 'react';
import Hero from './Hero';
import About from './About';
import ProjectsExp from './ProjectsExp';
import WhyHireMe from './WhyHireMe';
import ServicesContact from './ServicesContact';

export default function MobileFlow() {
  return (
    <main className="relative w-full h-screen overflow-y-scroll overflow-x-hidden snap-y snap-proximity z-10 scroll-smooth">
      {/* Mobile Flow re-uses the beautifully optimized vertical snap scenes we previously created */}
      <Hero />
      <About />
      <ProjectsExp />
      <WhyHireMe />
      <ServicesContact />
    </main>
  );
}
