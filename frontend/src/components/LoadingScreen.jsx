import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ──────────────────────────────────────────────
   iPhone-style "Hello" loading screen
   Mimics the Apple onboarding animation:
   - Deep dark background
   - "Hello" written in a beautiful cursive script
   - Fade-in, gentle scale, then fade out
   ────────────────────────────────────────────── */
export default function LoadingScreen({ onDone }) {
  const [phase, setPhase] = useState('in'); // 'in' | 'out'

  useEffect(() => {
    // Show "Hello" for 1.8s, then fade out and call onDone
    const timer = setTimeout(() => setPhase('out'), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {phase === 'in' && (
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          {/* Subtle radial glow in center */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(108,99,255,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          {/* "Hello" text — Apple-style cursive */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            style={{ position: 'relative', zIndex: 1 }}
          >
            <span
              style={{
                fontFamily: '"Snell Roundhand", "Brush Script MT", "Apple Chancery", "Dancing Script", cursive',
                fontSize: 'clamp(72px, 15vw, 120px)',
                fontWeight: 400,
                color: '#fff',
                letterSpacing: '-0.02em',
                display: 'block',
                lineHeight: 1.1,
                textShadow: '0 0 60px rgba(255,255,255,0.15), 0 0 120px rgba(108,99,255,0.2)',
                WebkitFontSmoothing: 'antialiased',
              }}
            >
              Hello.
            </span>
          </motion.div>

          {/* Subtle tagline below */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.35, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{
              position: 'relative',
              zIndex: 1,
              marginTop: '20px',
              color: '#fff',
              fontSize: '13px',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              fontFamily: '"DM Sans", sans-serif',
            }}
          >
            Vrund Darji
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
