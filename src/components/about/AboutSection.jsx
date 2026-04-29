import React from 'react';
import { motion } from 'framer-motion';

const SKILLS = [
  'UI/UX Design', 'Design Systems', 'Framer Motion', 'Figma Prototyping',
  'AI Workflows', 'Generative AI', 'Product Strategy', 'A/B Testing',
  'React & Vite', 'Tailwind CSS', 'GSAP', 'Interaction Design',
];

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: 'clamp(80px, 10vw, 140px) clamp(16px, 5vw, 80px)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 80, alignItems: 'start' }}>

        {/* Left — Bio */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p style={{ fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 20 }}>
            About
          </p>
          <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 32 }}>
            Sagar Mishra
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p style={{ fontFamily: 'Inter', fontSize: 17, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.7 }}>
              I'm a UI/UX designer focused on building high-impact digital products.
            </p>
            <p style={{ fontFamily: 'Inter', fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              With a background in systems and operations, I bring structure, speed, and clarity to every project.
            </p>
            <p style={{ fontFamily: 'Inter', fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              I combine AI workflows with design thinking to create experiences that perform — not just look good.
            </p>
          </div>
        </motion.div>

        {/* Right — Skills Grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        >
          <p style={{ fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 24 }}>
            Capabilities
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
            {SKILLS.map((skill, i) => (
              <div
                key={i}
                style={{
                  padding: '14px 0',
                  borderBottom: '1px solid var(--border)',
                  borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none',
                  paddingRight: i % 2 === 0 ? 20 : 0,
                  paddingLeft: i % 2 === 1 ? 20 : 0,
                }}
              >
                <p style={{ fontFamily: 'Inter', fontSize: 13, color: 'var(--text-secondary)', letterSpacing: '0.02em' }}>
                  {skill}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
