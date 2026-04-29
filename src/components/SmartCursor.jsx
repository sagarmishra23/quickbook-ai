import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

export default function SmartCursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const rafRef = useRef(null);
  const pos = useRef({ x: -300, y: -300 });
  const smoothPos = useRef({ x: -300, y: -300 });
  const { cursorState, cursorLabel } = useCursor();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    setIsDesktop(window.matchMedia('(pointer: fine)').matches);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    // RAF loop with lerp for smooth trailing outer ring
    const loop = () => {
      // Inner dot — snaps instantly
      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
      }
      // Outer ring — lerps for premium trailing feel
      smoothPos.current.x += (pos.current.x - smoothPos.current.x) * 0.12;
      smoothPos.current.y += (pos.current.y - smoothPos.current.y) * 0.12;
      if (outerRef.current) {
        const isView = cursorState === 'view';
        const size = isView ? 80 : 40;
        outerRef.current.style.transform = `translate(${smoothPos.current.x - size / 2}px, ${smoothPos.current.y - size / 2}px)`;
        outerRef.current.style.width = `${size}px`;
        outerRef.current.style.height = `${size}px`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isDesktop, cursorState]);

  if (!isDesktop) return null;

  const isView = cursorState === 'view';

  return (
    <>
      <style>{`
        @media (pointer: fine) { *, *::before, *::after { cursor: none !important; } }
      `}</style>

      {/* Trailing outer ring */}
      <div
        ref={outerRef}
        aria-hidden="true"
        style={{
          position: 'fixed', top: 0, left: 0,
          width: 40, height: 40,
          borderRadius: '50%',
          border: isView ? 'none' : '1.5px solid rgba(0,200,255,0.7)',
          background: isView
            ? 'rgba(0,200,255,0.9)'
            : 'transparent',
          boxShadow: isView
            ? '0 0 20px rgba(0,200,255,0.6), 0 0 40px rgba(0,200,255,0.3)'
            : '0 0 10px rgba(0,200,255,0.2)',
          zIndex: 99998,
          pointerEvents: 'none',
          willChange: 'transform, width, height',
          transition: 'border 0.2s ease, background 0.2s ease, box-shadow 0.2s ease',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <AnimatePresence>
          {isView && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.15 }}
              style={{
                fontFamily: 'Inter', fontSize: 10, fontWeight: 800,
                color: '#000', letterSpacing: '0.08em', textTransform: 'uppercase',
                pointerEvents: 'none', userSelect: 'none',
              }}
            >
              {cursorLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Inner dot — snaps instantly, mix-blend for universal contrast */}
      <div
        ref={innerRef}
        aria-hidden="true"
        style={{
          position: 'fixed', top: 0, left: 0,
          width: 8, height: 8,
          borderRadius: '50%',
          backgroundColor: '#fff',
          mixBlendMode: 'difference',
          zIndex: 99999,
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      />
    </>
  );
}
