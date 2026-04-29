import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CASE_STUDIES = {
  1: {
    title: 'Fintech Dashboard', category: 'Product Design',
    client: 'FinFlow Inc.', year: '2024', role: 'Lead Product Designer',
    heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    context: 'FinFlow is a B2B analytics platform serving 2,000+ mid-market finance companies. Their flagship dashboard was built in 2019 and had never undergone a UX overhaul.',
    problem: 'The core business problem was not "the dashboard looks outdated." It was that 38% of new users churned in their first 14 days — before seeing any value. The interface was cognitively overloaded, surfacing 60+ data points without hierarchy. Finance teams were switching to manual Excel reporting because they trusted it more.',
    process: 'I ran 12 user interviews across 4 customer segments, mapped 3 distinct mental models, and identified the "aha moment" (seeing their custom KPI trend) took an average of 11 minutes. I prototyped 4 directions in Figma, ran moderated usability tests with 8 participants, and shipped a phased redesign in 6 weeks.',
    solution: 'A progressive disclosure architecture that surfaces 3 key metrics on load (the "answer"), with the full dataset available one click deeper. Added contextual tooltips, a smart defaults system that pre-selects the user\'s most-viewed metrics, and a 4-step guided onboarding flow.',
    impact: [
      { value: '+25%', label: '30-day user retention' },
      { value: '-11min', label: 'Time to "aha moment"' },
      { value: '94%', label: 'Onboarding completion rate' },
      { value: '-38%', label: '14-day churn rate' },
    ]
  }
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: 'easeOut' }
};

export default function CaseStudyPage() {
  const { id } = useParams();
  const study = CASE_STUDIES[id];

  if (!study) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', color: 'var(--text-primary)' }}>
      Case study not found. <Link to="/" style={{ color: 'var(--accent)', marginLeft: 8 }}>Back home</Link>
    </div>
  );

  const sections = [
    { label: 'Context',            content: study.context },
    { label: 'Strategic Problem',  content: study.problem },
    { label: 'Process',            content: study.process },
    { label: 'Solution',           content: study.solution },
  ];

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--text-primary)' }}>

      {/* Back nav */}
      <div style={{ padding: '28px clamp(16px,5vw,80px)', borderBottom: '1px solid var(--border)' }}>
        <Link
          to="/"
          style={{ fontFamily: 'Inter', fontSize: 13, color: 'var(--text-secondary)', textDecoration: 'none', letterSpacing: '0.08em', display: 'inline-flex', alignItems: 'center', gap: 8 }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
        >
          ← Back to portfolio
        </Link>
      </div>

      {/* Hero */}
      <div style={{ position: 'relative', height: '55vh', overflow: 'hidden' }}>
        <img src={study.heroImage} alt={study.title} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4) grayscale(20%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', padding: 'clamp(24px, 5vw, 80px)' }}>
          <motion.div {...fadeUp}>
            <p style={{ fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12 }}>
              {study.category} · {study.year}
            </p>
            <h1 style={{ fontFamily: 'Syne', fontSize: 'clamp(2rem, 6vw, 5rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
              {study.title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Meta strip */}
      <div style={{ borderBottom: '1px solid var(--border)', display: 'flex', gap: 48, padding: '24px clamp(16px,5vw,80px)', flexWrap: 'wrap' }}>
        {[['Client', study.client], ['Year', study.year], ['Role', study.role]].map(([k, v]) => (
          <div key={k}>
            <p style={{ fontFamily: 'Inter', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 4 }}>{k}</p>
            <p style={{ fontFamily: 'Syne', fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{v}</p>
          </div>
        ))}
      </div>

      {/* Body */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: 'clamp(48px,8vw,100px) clamp(16px,4vw,40px)' }}>
        {sections.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            style={{ marginBottom: 56, paddingBottom: 56, borderBottom: i < sections.length - 1 ? '1px solid var(--border)' : 'none' }}
          >
            <p style={{ fontFamily: 'Inter', fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 16 }}>
              0{i + 1} — {s.label}
            </p>
            <p style={{ fontFamily: 'Inter', fontSize: 'clamp(1rem, 1.6vw, 1.15rem)', lineHeight: 1.85, color: 'var(--text-secondary)' }}>
              {s.content}
            </p>
          </motion.div>
        ))}

        {/* Post-Launch Impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
        >
          <p style={{ fontFamily: 'Inter', fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 32 }}>
            05 — Post-Launch Impact
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 20 }}>
            {study.impact.map((item, i) => (
              <div key={i} style={{ padding: '28px 20px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, textAlign: 'center' }}>
                <p style={{ fontFamily: 'Syne', fontSize: 'clamp(1.8rem,4vw,2.5rem)', fontWeight: 800, color: 'var(--accent)', letterSpacing: '-0.03em', lineHeight: 1 }}>{item.value}</p>
                <p style={{ fontFamily: 'Inter', fontSize: 12, color: 'var(--text-secondary)', marginTop: 8 }}>{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

    </div>
  );
}
