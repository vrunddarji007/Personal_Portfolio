import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ──────────────────────────────────────────────
   Luxury "Hello." + 1→100% Loading Screen
   - Orbital SVG progress ring synced to 1..100%
   - Counter-rotating ambient halo & glowing dot
   - Smooth 60fps requestAnimationFrame counter
   ────────────────────────────────────────────── */

const RING_RADIUS = 148;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const PARTICLES = [
  { top: '12%', left: '14%', size: 4, delay: 0.0, dur: 3.4 },
  { top: '18%', left: '22%', size: 4, delay: 0.3, dur: 3.1 },
  { top: '14%', left: '52%', size: 3, delay: 0.9, dur: 3.5 },
  { top: '10%', left: '68%', size: 5, delay: 0.2, dur: 3.9 },
  { top: '24%', left: '76%', size: 5, delay: 0.4, dur: 3.8 },
  { top: '16%', left: '88%', size: 3, delay: 1.1, dur: 2.9 },
  { top: '28%', left: '10%', size: 5, delay: 0.6, dur: 3.7 },
  { top: '34%', left: '30%', size: 2, delay: 1.3, dur: 2.7 },
  { top: '32%', left: '64%', size: 3, delay: 0.5, dur: 3.3 },
  { top: '36%', left: '86%', size: 4, delay: 0.8, dur: 4.1 },
  { top: '46%', left: '8%',  size: 3, delay: 0.2, dur: 3.0 },
  { top: '48%', left: '24%', size: 5, delay: 1.0, dur: 3.8 },
  { top: '44%', left: '74%', size: 4, delay: 0.4, dur: 3.2 },
  { top: '52%', left: '92%', size: 3, delay: 0.7, dur: 3.6 },
  { top: '60%', left: '14%', size: 4, delay: 1.2, dur: 3.4 },
  { top: '62%', left: '34%', size: 3, delay: 0.1, dur: 2.8 },
  { top: '58%', left: '68%', size: 5, delay: 0.9, dur: 4.2 },
  { top: '64%', left: '84%', size: 3, delay: 0.3, dur: 3.1 },
  { top: '72%', left: '18%', size: 3, delay: 0.7, dur: 3.2 },
  { top: '76%', left: '80%', size: 4, delay: 0.2, dur: 4.0 },
  { top: '78%', left: '8%',  size: 5, delay: 0.5, dur: 3.7 },
  { top: '80%', left: '36%', size: 4, delay: 1.4, dur: 3.3 },
  { top: '84%', left: '48%', size: 4, delay: 0.5, dur: 3.6 },
  { top: '82%', left: '62%', size: 3, delay: 0.8, dur: 2.9 },
  { top: '88%', left: '26%', size: 3, delay: 0.1, dur: 3.5 },
  { top: '90%', left: '72%', size: 5, delay: 1.0, dur: 3.9 },
  { top: '86%', left: '90%', size: 4, delay: 0.6, dur: 3.2 },
  { top: '22%', left: '40%', size: 2, delay: 1.2, dur: 2.6 },
];

const SHOOTING_STARS = [
  { top: '8%',  left: '10%', len: 110, delay: 0.2, dur: 1.4, repeatDelay: 1.6 },
  { top: '18%', left: '45%', len: 130, delay: 0.9, dur: 1.3, repeatDelay: 1.9 },
  { top: '6%',  left: '72%', len: 95,  delay: 1.5, dur: 1.2, repeatDelay: 2.0 },
  { top: '32%', left: '5%',  len: 120, delay: 2.1, dur: 1.5, repeatDelay: 1.7 },
  { top: '28%', left: '62%', len: 105, delay: 0.6, dur: 1.3, repeatDelay: 2.2 },
  { top: '48%', left: '15%', len: 90,  delay: 1.8, dur: 1.2, repeatDelay: 1.8 },
  { top: '12%', left: '28%', len: 115, delay: 2.6, dur: 1.4, repeatDelay: 1.5 },
  { top: '40%', left: '80%', len: 100, delay: 1.2, dur: 1.3, repeatDelay: 2.1 },
];

const ASTEROIDS = [
  { startX: '-8vw',  startY: '8vh',   endX: '105vw', endY: '68vh',  size: 16, delay: 0.3, dur: 4.2, rot: 280 },
  { startX: '15vw',  startY: '-8vh',  endX: '92vw',  endY: '105vh', size: 12, delay: 1.1, dur: 3.8, rot: -220 },
  { startX: '55vw',  startY: '-6vh',  endX: '110vw', endY: '62vh',  size: 18, delay: 0.7, dur: 4.5, rot: 320 },
  { startX: '-6vw',  startY: '38vh',  endX: '88vw',  endY: '105vh', size: 11, delay: 1.9, dur: 3.6, rot: -300 },
  { startX: '35vw',  startY: '-10vh', endX: '108vw', endY: '85vh',  size: 14, delay: 2.4, dur: 4.0, rot: 240 },
];

export default function LoadingScreen({ onDone }) {
  const [phase, setPhase] = useState('in'); // 'in' | 'out'
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const duration = 4800; // ms for 1 -> 100 (~5.7s total with hold & exit)
    const startTime = performance.now();
    let frameId;
    let exitTimer;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth easeInOutCubic curve for organic acceleration & precision finish
      const eased = t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const value = Math.max(1, Math.min(100, Math.round(1 + eased * 99)));
      setProgress(value);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        exitTimer = setTimeout(() => setPhase('out'), 400);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, []);

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress / 100);
  const statusText =
    progress < 35
      ? 'Initializing Experience'
      : progress < 75
        ? 'Loading Projects & Assets'
        : progress < 100
          ? 'Polishing Interface'
          : 'Ready';

  return (
    <AnimatePresence onExitComplete={onDone}>
      {phase === 'in' && (
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundImage: "linear-gradient(to bottom, rgba(4,5,12,0.42), rgba(4,5,12,0.58)), url('/loading-bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Ambient breathing aurora glow */}
          <motion.div
            animate={{
              scale: [0.95, 1.12, 0.98],
              opacity: [0.45, 0.8, 0.5],
            }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              width: 'min(520px, 90vw)',
              height: 'min(520px, 90vw)',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(108,99,255,0.22) 0%, rgba(67,232,184,0.08) 45%, transparent 72%)',
              filter: 'blur(32px)',
              pointerEvents: 'none',
            }}
          />

          {/* Subtle floating ambient particles */}
          {PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: [0.15, 0.75, 0.15],
                y: [-8, 8, -8],
                scale: [0.85, 1.25, 0.85],
              }}
              transition={{
                duration: p.dur,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                top: p.top,
                left: p.left,
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                background: idx % 2 === 0 ? '#8b83ff' : '#43e8b8',
                boxShadow: idx % 2 === 0
                  ? '0 0 12px rgba(139,131,255,0.9)'
                  : '0 0 12px rgba(67,232,184,0.9)',
                pointerEvents: 'none',
              }}
            />
          ))}

          {/* Falling shooting stars */}
          {SHOOTING_STARS.map((s, idx) => (
            <motion.div
              key={`star-${idx}`}
              initial={{ opacity: 0, x: 0, y: 0, rotate: 35 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: [0, 260],
                y: [0, 180],
                rotate: 35,
              }}
              transition={{
                duration: s.dur,
                delay: s.delay,
                repeat: Infinity,
                repeatDelay: s.repeatDelay,
                ease: 'easeOut',
              }}
              style={{
                position: 'absolute',
                top: s.top,
                left: s.left,
                width: s.len,
                height: 2,
                borderRadius: 999,
                transformOrigin: 'right center',
                background: 'linear-gradient(90deg, rgba(108,99,255,0) 0%, rgba(165,160,255,0.65) 60%, #ffffff 100%)',
                boxShadow: '0 0 10px rgba(255,255,255,0.7)',
                pointerEvents: 'none',
              }}
            />
          ))}

          {/* Falling asteroids */}
          {ASTEROIDS.map((a, idx) => (
            <motion.div
              key={`ast-${idx}`}
              initial={{ x: a.startX, y: a.startY, opacity: 0, rotate: 0 }}
              animate={{
                x: a.endX,
                y: a.endY,
                opacity: [0, 0.9, 0.9, 0],
                rotate: a.rot,
              }}
              transition={{
                duration: a.dur,
                delay: a.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: a.size,
                height: a.size,
                clipPath: 'polygon(25% 5%, 78% 12%, 96% 48%, 74% 92%, 22% 88%, 4% 46%)',
                background: idx % 2 === 0
                  ? 'linear-gradient(135deg, #cbd5e1 0%, #64748b 55%, #1e293b 100%)'
                  : 'linear-gradient(135deg, #a5b4fc 0%, #6c63ff 55%, #1e1b4b 100%)',
                boxShadow: '0 0 14px rgba(108,99,255,0.55)',
                pointerEvents: 'none',
              }}
            />
          ))}

          {/* Center Orbital Ring + "Hello." */}
          <div
            style={{
              position: 'relative',
              width: 'min(340px, 84vw)',
              height: 'min(340px, 84vw)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
            }}
          >
            {/* Outer slowly spinning dashed orbital ring */}
            <motion.svg
              viewBox="0 0 340 340"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}
            >
              <circle
                cx="170"
                cy="170"
                r="162"
                fill="none"
                stroke="rgba(139,131,255,0.18)"
                strokeWidth="1"
                strokeDasharray="4 10"
              />
              {/* Orbiting comet dot */}
              <circle
                cx="170"
                cy="8"
                r="3.5"
                fill="#43e8b8"
                style={{ filter: 'drop-shadow(0 0 8px #43e8b8)' }}
              />
            </motion.svg>

            {/* Counter-rotating inner subtle halo */}
            <motion.svg
              viewBox="0 0 340 340"
              animate={{ rotate: -360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}
            >
              <circle
                cx="170"
                cy="170"
                r="134"
                fill="none"
                stroke="rgba(67,232,184,0.12)"
                strokeWidth="1"
                strokeDasharray="18 14"
              />
            </motion.svg>

            {/* Main 1 -> 100% progress arc */}
            <svg
              viewBox="0 0 340 340"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                transform: 'rotate(-90deg)',
                pointerEvents: 'none',
              }}
            >
              <defs>
                <linearGradient id="loaderArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6c63ff" />
                  <stop offset="55%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#43e8b8" />
                </linearGradient>
              </defs>
              {/* Track */}
              <circle
                cx="170"
                cy="170"
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="3"
              />
              {/* Active progress stroke */}
              <circle
                cx="170"
                cy="170"
                r={RING_RADIUS}
                fill="none"
                stroke="url(#loaderArcGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(108,99,255,0.65))',
                }}
              />
            </svg>

            {/* Center Content: Hello. + Name */}
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              style={{
                position: 'relative',
                zIndex: 2,
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: '"Snell Roundhand", "Brush Script MT", "Apple Chancery", "Dancing Script", cursive',
                  fontSize: 'clamp(58px, 12vw, 94px)',
                  fontWeight: 400,
                  color: '#fff',
                  letterSpacing: '-0.02em',
                  display: 'block',
                  lineHeight: 1.08,
                  textShadow: '0 0 40px rgba(255,255,255,0.18), 0 0 90px rgba(108,99,255,0.35)',
                  WebkitFontSmoothing: 'antialiased',
                }}
              >
                Hello.
              </span>

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 0.55, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                style={{
                  marginTop: '10px',
                  color: '#fff',
                  fontSize: '12px',
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  fontFamily: '"DM Sans", sans-serif',
                }}
              >
                Vrund Darji
              </motion.p>
            </motion.div>
          </div>

          {/* 1 -> 100% Digital Readout + Glowing Progress Bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{
              position: 'relative',
              zIndex: 2,
              marginTop: '28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
              width: 'min(260px, 72vw)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                width: '100%',
                fontFamily: '"DM Sans", sans-serif',
              }}
            >
              <span
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.45)',
                }}
              >
                {statusText}
              </span>
              <span
                style={{
                  fontFamily: '"Syne", sans-serif',
                  fontSize: '22px',
                  fontWeight: 700,
                  fontVariantNumeric: 'tabular-nums',
                  background: 'linear-gradient(135deg, #ffffff 0%, #a78bfa 55%, #43e8b8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 0 12px rgba(108,99,255,0.4))',
                }}
              >
                {progress}%
              </span>
            </div>

            {/* Thin neon bar */}
            <div
              style={{
                width: '100%',
                height: '3px',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.08)',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  borderRadius: '999px',
                  background: 'linear-gradient(90deg, #6c63ff 0%, #a78bfa 55%, #43e8b8 100%)',
                  boxShadow: '0 0 12px rgba(67,232,184,0.7)',
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
