import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────────────────
   Hero Section — Master-Level
   • Animated status badge (pulsing "Open to opportunities")
   • Typing effect cycling through roles
   • Framer Motion stagger entrance
   • Real CTA buttons: Projects | Download Resume | Contact
   ───────────────────────────────────────────────────── */

const ROLES = [
  'Full-Stack Developer',
  'MERN Stack Developer',
  'MEAN Stack Developer',
  'React.js Developer',
  'Node.js Developer',
];

function useTypingEffect(words, typingSpeed = 80, deletingSpeed = 45, pauseMs = 1800) {
  const [displayed, setDisplayed] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const tick = () => {
      const current = words[wordIndex % words.length];
      if (!isDeleting) {
        setDisplayed(current.slice(0, displayed.length + 1));
        if (displayed.length + 1 === current.length) {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), pauseMs);
          return;
        }
      } else {
        setDisplayed(current.slice(0, displayed.length - 1));
        if (displayed.length - 1 === 0) {
          setIsDeleting(false);
          setWordIndex(i => i + 1);
        }
      }
    };
    timeoutRef.current = setTimeout(tick, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timeoutRef.current);
  }, [displayed, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return displayed;
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay: i * 0.13, ease: [0.16, 1, 0.3, 1] },
  }),
};

function Hero() {
  const typedRole = useTypingEffect(ROLES);

  const stats = [
    { label: 'Projects Built', value: '4+' },
    { label: 'Stack', value: 'MERN+MEAN' },
    { label: 'Status', value: 'Open' },
    { label: 'Coffee / Day', value: '∞' },
  ];

  return (
    <section id="hero" aria-label="Hero">
      {/* ── Internship status badge ── */}
      <motion.div
        className="hero-badge"
        variants={fadeUp}
        custom={0}
        initial="hidden"
        animate="show"
      >
        <span className="badge-dot" />
        Open to Internship &amp; SDE Roles — Batch 2027
      </motion.div>

      {/* ── Name ── */}
      <motion.h1
        className="hero-title"
        variants={fadeUp}
        custom={1}
        initial="hidden"
        animate="show"
      >
        <span className="grad1">Vrund</span>{' '}
        <span className="grad2">Darji.</span>
      </motion.h1>

      {/* ── Typing role ── */}
      <motion.div
        className="hero-role-row"
        variants={fadeUp}
        custom={2}
        initial="hidden"
        animate="show"
      >
        <span className="hero-role-prefix">I'm a </span>
        <span className="hero-typed">
          {typedRole}
          <span className="hero-cursor" aria-hidden="true">|</span>
        </span>
      </motion.div>

      {/* ── Sub text ── */}
      <motion.p
        className="hero-sub"
        variants={fadeUp}
        custom={3}
        initial="hidden"
        animate="show"
      >
        Final-year B.Tech IT student building production-grade full-stack apps with the{' '}
        <span className="hl-inline">MERN</span> &amp; <span className="hl-inline">MEAN</span> stacks.
        Real-time systems, secure APIs, and clean UIs — shipped and deployed.
      </motion.p>

      {/* ── CTA buttons ── */}
      <motion.div
        className="hero-btns"
        variants={fadeUp}
        custom={4}
        initial="hidden"
        animate="show"
      >
        <a href="#projects" className="btn-primary">
          View Projects
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 6 }}>
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
            <Link
              to="/resume"
              className="btn-secondary"
              aria-label="View Vrund Darji resume"
            >
              View Resume
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 6 }}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </Link>
        <a href="#contact" className="btn-glass-3d">
          Contact Me
        </a>
      </motion.div>

      {/* ── Stats row ── */}
      <motion.div
        className="hero-stats"
        variants={fadeUp}
        custom={5}
        initial="hidden"
        animate="show"
      >
        {stats.map((stat, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-num">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        aria-hidden="true"
      >
        <div className="scroll-mouse">
          <div className="scroll-dot" />
        </div>
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}

export default Hero;
