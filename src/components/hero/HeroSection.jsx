import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden' }}
      aria-label="Hero section"
    >
      {/* ── Injected CSS — faithful 1:1 from spec ── */}
      <style>{`
        .scene-bg {
          position: absolute;
          inset: 0;
          background-image: linear-gradient(
            hsl(205, 77%, 55%) 50%,
            hsl(84, 54%, 50%)
          );
          overflow: hidden;
        }

        /* Clouds */
        .cloud {
          width: 13em;
          height: 3.5em;
          background-color: #fff;
          border-radius: 6em;
          margin-top: 10%;
          position: absolute;
          opacity: 0.4;
          z-index: 10;
          display: inline-block;
        }
        .cloud::before,
        .cloud::after {
          content: "";
          position: absolute;
          background-color: #fff;
          border-radius: 50%;
        }
        .cloud::before {
          width: 4em; height: 4em;
          top: -2em; left: 1.5em;
        }
        .cloud::after {
          width: 6em; height: 6em;
          top: -4em; left: 5.25em;
        }
        .cloud:first-child { animation: wind 80s linear infinite reverse; }
        .cloud:last-child  { animation: wind 50s linear infinite reverse; }

        /* Wrapper fixed to bottom */
        .wrapper {
          width: 100%;
          height: 200px;
          position: absolute;
          bottom: 0;
          z-index: 20;
        }

        /* Land */
        .land {
          width: 100%;
          height: 15%;
          position: absolute;
          background-image: linear-gradient(hsl(43, 41%, 52%), hsl(48, 68%, 69%));
          transform: perspective(60em) rotateX(50deg);
          bottom: 100px;
        }

        /* Pillars */
        .pillars {
          display: flex;
          justify-content: space-around;
          position: absolute;
          width: 100%;
          bottom: 80px;
          z-index: 22;
        }
        .pillar {
          width: 0;
          height: 25em;
          border: 30px solid;
          position: relative;
          border-bottom: 25em solid #ccc;
          border-top: 25px solid transparent;
          border-left: 40px solid transparent;
          border-right: 40px solid transparent;
          margin-top: -24em;
        }
        .pillar::after {
          content: "";
          width: 60px;
          height: 0;
          position: absolute;
          top: 25em;
          left: -30px;
          border-right: 10px solid transparent;
          border-left: 10px solid transparent;
          border-bottom: 50px solid #ccc;
        }
        .pillar:first-child { margin-right: 25%; }

        /* Floor */
        .floor {
          width: 100%;
          height: 30%;
          position: absolute;
          bottom: 0;
          background-image: linear-gradient(
            hsl(213, 19%, 89%) 30%,
            hsl(218, 43%, 27%)
          );
          transform: perspective(150px) rotateX(50deg);
          transform-origin: bottom center;
        }
        .grid {
          width: 100%;
          height: 100%;
          position: absolute;
          background-image:
            linear-gradient(hsl(218, 43%, 27%) -0.1em, transparent 0.2em),
            linear-gradient(90deg, hsl(218, 43%, 27%) -0.1em, transparent 0.2em);
          background-size: 5em 2em;
        }

        /* Floating character */
        .img-container {
          display: flex;
          justify-content: center;
          align-items: center;
          position: absolute;
          width: 100%;
          bottom: 100px;
          z-index: 30;
        }
        .img-container::after {
          content: "";
          width: 250px;
          height: 20px;
          background-color: rgba(0, 0, 0, 0.2);
          position: absolute;
          bottom: -30px;
          border-radius: 50%;
          margin-left: -50px;
          z-index: 30;
          animation: shadow 1s infinite alternate;
        }
        .img-goku {
          height: 240px;
          width: auto;
          object-fit: contain;
          object-position: top;
          z-index: 30;
          animation: float 1s infinite alternate;
          filter: drop-shadow(0 8px 32px rgba(0,0,0,0.35));
          border-radius: 8px;
        }

        /* Keyframes */
        @keyframes wind {
          from { left: -300px; }
          to   { left: 100%; }
        }
        @keyframes float {
          to { transform: translateY(-30px); }
        }
        @keyframes shadow {
          to { transform: scale(0.6); }
        }
      `}</style>

      {/* ── Scene ── */}
      <div className="scene-bg">

        {/* Clouds */}
        <div className="cloud" style={{ left: '-300px' }} />
        <div className="cloud" style={{ left: '-300px', marginTop: '18%' }} />

        {/* 3D Goku — Sketchfab embed */}
        <div className="img-container" style={{ pointerEvents: 'none' }}>
          <div style={{
            width: 360, height: 460,
            animation: 'scene-float3d 2s ease-in-out infinite alternate',
            pointerEvents: 'all',
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.35))',
          }}>
            <style>{`
              @keyframes scene-float3d {
                to { transform: translateY(-28px); }
              }
            `}</style>
            <iframe
              title="Goku 3D"
              src="https://sketchfab.com/models/46b4074ced0042748bee9091c1d68400/embed?autostart=1&ui_controls=0&ui_infos=0&ui_inspector=0&ui_stop=0&ui_watermark=0&ui_watermark_link=0&camera=0&transparent=1&autospin=0.4&preload=1"
              allow="autoplay; fullscreen; xr-spatial-tracking"
              style={{
                width: '100%', height: '100%',
                border: 'none', background: 'transparent',
                borderRadius: 12,
              }}
            />
          </div>
        </div>

        {/* Bottom wrapper: pillars + land + floor */}
        <div className="wrapper">
          <div className="pillars">
            <div className="pillar" />
            <div className="pillar" />
          </div>
          <div className="land" />
          <div className="floor">
            <div className="grid" />
          </div>
        </div>
      </div>

      {/* ── Minimal identity overlay — top-left ── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        style={{
          position: 'absolute', top: 28, left: 36,
          zIndex: 50, pointerEvents: 'none',
        }}
      >
        <p style={{
          fontFamily: 'Syne', fontWeight: 800, fontSize: 20,
          color: '#fff', letterSpacing: '-0.02em',
          textShadow: '0 2px 12px rgba(0,0,0,0.4)',
          margin: 0,
        }}>
          Sagar Mishra
        </p>
        <p style={{
          fontFamily: 'Inter', fontSize: 11, fontWeight: 500,
          color: 'rgba(255,255,255,0.75)', letterSpacing: '0.18em',
          textTransform: 'uppercase', margin: '4px 0 0',
        }}>
          UI/UX · AI Workflows
        </p>
      </motion.div>

      {/* ── "See Work" CTA — top-right ── */}
      <motion.a
        href="#work"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{
          position: 'absolute', top: 28, right: 36, zIndex: 50,
          fontFamily: 'Inter', fontSize: 12, fontWeight: 700,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color: '#fff', textDecoration: 'none',
          padding: '10px 22px', borderRadius: 999,
          background: 'rgba(0,0,0,0.25)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.3)',
          transition: 'background 0.25s ease, border-color 0.25s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,200,255,0.85)'; e.currentTarget.style.color = '#000'; e.currentTarget.style.borderColor = 'transparent'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.25)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
      >
        See My Work ↓
      </motion.a>

      {/* ── Scroll hint ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{
          position: 'absolute', bottom: 12, left: '50%',
          transform: 'translateX(-50%)', zIndex: 50,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        }}
      >
        <span style={{
          fontFamily: 'Inter', fontSize: 9, letterSpacing: '0.22em',
          color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase',
        }}>Scroll</span>
        <div style={{
          width: 1, height: 32,
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)',
          animation: 'scrollPulse 2s ease-in-out infinite',
        }} />
        <style>{`@keyframes scrollPulse { 0%,100%{opacity:0.3} 50%{opacity:1} }`}</style>
      </motion.div>
    </section>
  );
}
