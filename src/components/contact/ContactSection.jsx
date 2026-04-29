import React from 'react';
import { motion } from 'framer-motion';

export default function ContactSection() {
  return (
    <section id="contact" style={{ padding: 'clamp(100px, 14vw, 180px) clamp(16px, 5vw, 80px)', borderTop: '1px solid var(--border)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Background glow */}
      <div aria-hidden style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 300,
        background: 'radial-gradient(ellipse, var(--accent-glow) 0%, transparent 75%)',
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 24 }}
        >
          Available for UI/UX &amp; AI projects
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'Syne', fontWeight: 800,
            fontSize: 'clamp(3.5rem, 10vw, 9rem)',
            letterSpacing: '-0.04em', lineHeight: 0.95,
            color: 'var(--text-primary)', marginBottom: 48
          }}
        >
          LET'S TALK
        </motion.h2>

        <motion.a
          href="mailto:sagarmishrasept@gmail.com"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          style={{
            fontFamily: 'Inter', fontSize: 'clamp(1rem, 2vw, 1.4rem)',
            color: 'var(--accent)', textDecoration: 'none',
            borderBottom: '1px solid var(--accent)',
            paddingBottom: 4, display: 'inline-block',
            transition: 'opacity 0.3s ease'
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          sagarmishrasept@gmail.com
        </motion.a>
      </div>
    </section>
  );
}
