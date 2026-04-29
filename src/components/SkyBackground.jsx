import React from 'react';
import useDeviceDetect from '../hooks/useDeviceDetect';
import './SkyBackground.css';

export default function SkyBackground() {
  const { isMobile } = useDeviceDetect();

  return (
    <div className="sky-container">
      {/* Base Space Blue Gradient */}
      <div className="sky-gradient"></div>

      {/* Makoto Shinkai Style Clouds */}
      <div className="clouds-layer layer-1"></div>
      <div className="clouds-layer layer-2"></div>

      {/* Phoenix Particles - only load on desktop/tablet to save perf */}
      {!isMobile && (
        <div className="particles-container">
          {Array.from({ length: 20 }).map((_, i) => (
            <div 
              key={i} 
              className="phoenix-particle heavy-anim"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`
              }}
            ></div>
          ))}
        </div>
      )}

      {/* Phoenix Core Glow / Sunset Horizon */}
      <div className="phoenix-core-glow"></div>
    </div>
  );
}
