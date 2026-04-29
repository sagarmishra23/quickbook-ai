import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useCursor } from '../../context/CursorContext';

const PROJECTS = [
  {
    id: 1, title: 'Fintech Dashboard', category: '01 — Product Design',
    metric: '+25% Retention', description: 'Redesigned the core analytics dashboard, reducing cognitive load by 40% and driving a 25% increase in 30-day retention.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    size: 'large', // col-span-2
  },
  {
    id: 2, title: 'AI Pipeline', category: '02 — AI Workflows',
    metric: '-45% CPA', description: 'Built generative AI content workflows that cut cost-per-acquisition by 45% through precision targeting.',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop',
    size: 'small',
  },
  {
    id: 3, title: 'SaaS Growth Engine', category: '03 — Growth Design',
    metric: '$2M Pipeline', description: 'Redesigned the B2B onboarding flow and pricing page, contributing to $2M in new annual pipeline.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
    size: 'small',
  },
  {
    id: 4, title: 'Cinematic Brand', category: '04 — Visual Identity',
    metric: '3× Engagement', description: 'Full brand and motion identity system increasing social engagement threefold in 90 days.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
    size: 'large',
  },
];

// ─── Individual Bento Card ────────────────────────────────────────────────────
function BentoCard({ project, isHovered, onEnter, onLeave, onNavigate }) {
  const cardRef = useRef(null);
  const glimmerRef = useRef(null);
  const localMouse = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  // Spring values for 3D tilt
  const rotateX = useSpring(0, { stiffness: 300, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 300, damping: 20 });
  const scale   = useSpring(1,  { stiffness: 300, damping: 20 });

  // Magnetic pull via spring
  const x = useSpring(0, { stiffness: 300, damping: 20 });
  const y = useSpring(0, { stiffness: 300, damping: 20 });

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    // 3D tilt (max ±8deg)
    rotateY.set((dx / rect.width)  *  16);
    rotateX.set((dy / rect.height) * -16);

    // Magnetic pull (max 8px)
    x.set(dx * 0.06);
    y.set(dy * 0.06);

    // Glimmer position (RAF-free: lightweight enough inline)
    localMouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (glimmerRef.current) {
      glimmerRef.current.style.background = `radial-gradient(160px circle at ${localMouse.current.x}px ${localMouse.current.y}px, rgba(255,255,255,0.1) 0%, transparent 80%)`;
    }
  }, [rotateX, rotateY, x, y]);

  const handleMouseEnter = useCallback(() => {
    scale.set(1.02);
    onEnter(project.id);
  }, [scale, onEnter, project.id]);

  const handleMouseLeave = useCallback(() => {
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
    x.set(0);
    y.set(0);
    if (glimmerRef.current) glimmerRef.current.style.background = 'transparent';
    onLeave();
  }, [scale, rotateX, rotateY, x, y, onLeave]);

  const dimmed = isHovered === false; // parent tells us if another card is focused

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onNavigate(project.id)}
      style={{
        x, y,
        rotateX, rotateY, scale,
        perspective: 1000,
        opacity: dimmed ? 0.4 : 1,
        transition: 'opacity 0.4s ease',
        gridColumn: project.size === 'large' ? 'span 2' : 'span 1',
        position: 'relative', overflow: 'hidden',
        borderRadius: 20,
        border: '1px solid var(--border)',
        background: 'var(--surface)',
        minHeight: project.size === 'large' ? 380 : 320,
        willChange: 'transform',
      }}
      aria-label={`Case study: ${project.title}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onNavigate(project.id)}
    >
      {/* Base Image */}
      <motion.div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${project.image})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          scale: dimmed ? 1 : 1,
          filter: 'grayscale(30%)',
          transition: 'filter 0.5s ease',
        }}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(14,14,14,0.95) 0%, rgba(14,14,14,0.5) 50%, transparent 100%)'
      }} />

      {/* Glass Glimmer overlay */}
      <div ref={glimmerRef} style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none', borderRadius: 20 }} />

      {/* Content */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 10, padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <p style={{ fontFamily: 'Inter', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 8 }}>
          {project.category}
        </p>
        <h3 style={{ fontFamily: 'Syne', fontSize: 'clamp(1.2rem, 2vw, 1.6rem)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, lineHeight: 1.2 }}>
          {project.title}
        </h3>

        {/* Metric — revealed on hover */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileHover={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          style={{ marginBottom: 10 }}
        >
          <span style={{ fontFamily: 'Syne', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: 'var(--accent)', letterSpacing: '-0.02em' }}>
            {project.metric}
          </span>
        </motion.div>

        <p style={{ fontFamily: 'Inter', fontSize: 13, lineHeight: 1.6, color: 'var(--text-secondary)', maxWidth: 420 }}>
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Bento Grid Container ─────────────────────────────────────────────────────
export default function BentoGrid() {
  const [hoveredId, setHoveredId] = useState(null);
  const { setCursorState, setCursorLabel } = useCursor();

  const handleEnter = useCallback((id) => {
    setHoveredId(id);
    setCursorState('view');
    setCursorLabel('VIEW');
  }, [setCursorState, setCursorLabel]);

  const handleLeave = useCallback(() => {
    setHoveredId(null);
    setCursorState('default');
  }, [setCursorState]);

  const handleNavigate = useCallback((id) => {
    window.location.href = `/case-study/${id}`;
  }, []);

  return (
    <section id="work" style={{ padding: 'clamp(80px, 10vw, 140px) clamp(16px, 5vw, 80px)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ marginBottom: 56 }}
        >
          <p style={{ fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12 }}>
            Selected Work
          </p>
          <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            Case Studies
          </h2>
        </motion.div>

        {/* The Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
        }}>
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
              style={{ gridColumn: project.size === 'large' ? 'span 2' : 'span 1' }}
            >
              <BentoCard
                project={project}
                isHovered={hoveredId === null ? null : hoveredId === project.id}
                onEnter={handleEnter}
                onLeave={handleLeave}
                onNavigate={handleNavigate}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
