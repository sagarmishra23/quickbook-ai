import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const METRICS = [
  { value: '34%', direction: '↓', label: 'Checkout Abandonment', detail: 'E-commerce checkout redesign' },
  { value: '3×',  direction: '↑', label: 'Engagement Rate',     detail: 'Brand identity & motion system' },
  { value: '$2M', direction: '↑', label: 'Pipeline Generated',  detail: 'B2B SaaS onboarding redesign' },
  { value: '25%', direction: '↑', label: 'User Retention',      detail: 'Fintech dashboard overhaul' },
];

const TESTIMONIALS = [
  {
    quote: "Sagar doesn't just design screens — he designs revenue. The checkout redesign he delivered directly contributed to a 34% reduction in abandonment within 60 days of launch.",
    author: 'Alex Chen', role: 'CPO, FinFlow Inc.'
  },
  {
    quote: "Working with Sagar felt like having a senior product strategist and a world-class designer in one. He shipped a complete design system in 3 weeks that our team has been iterating on for months.",
    author: 'Priya Nair', role: 'Founder, Aria Health'
  },
];

function CounterMetric({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: 'easeOut' }}
      style={{
        padding: '40px 32px',
        borderTop: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', gap: 8,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span style={{ fontFamily: 'Syne', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: 'var(--accent)', letterSpacing: '-0.04em', lineHeight: 1 }}>
          {item.value}
        </span>
        <span style={{ fontFamily: 'Syne', fontSize: '1.6rem', color: 'var(--accent)', opacity: 0.7 }}>
          {item.direction}
        </span>
      </div>
      <p style={{ fontFamily: 'Inter', fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>
        {item.label}
      </p>
      <p style={{ fontFamily: 'Inter', fontSize: 12, color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>
        {item.detail}
      </p>
    </motion.div>
  );
}

export default function ProofSection() {
  return (
    <section id="proof" style={{ padding: 'clamp(80px, 10vw, 140px) clamp(16px, 5vw, 80px)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 64 }}
        >
          <p style={{ fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12 }}>
            Business Impact
          </p>
          <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            Design that ships.<br />Results that prove it.
          </h2>
        </motion.div>

        {/* Metrics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 0, marginBottom: 80,
          borderBottom: '1px solid var(--border)'
        }}>
          {METRICS.map((item, i) => (
            <CounterMetric key={i} item={item} index={i} />
          ))}
        </div>

        {/* Testimonials */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{
                padding: '32px 28px',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 16,
              }}
            >
              <p style={{ fontFamily: 'Inter', fontSize: 15, lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 24, fontStyle: 'italic' }}>
                "{t.quote}"
              </p>
              <div>
                <p style={{ fontFamily: 'Syne', fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{t.author}</p>
                <p style={{ fontFamily: 'Inter', fontSize: 12, color: 'var(--accent)', letterSpacing: '0.08em', marginTop: 2 }}>{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
