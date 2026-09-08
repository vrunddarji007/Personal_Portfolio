import { motion } from 'framer-motion';
import { IconDeveloper } from './Icons';

/* ─────────────────────────────────────────
   About Section — Vrund Darji
   Real bio, location, stack, availability
   ───────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

function About() {
  const facts = [
    { label: 'Location', value: 'Vadodara, Gujarat' },
    { label: 'Role', value: 'Full-Stack Developer' },
    { 
      label: 'Availability', 
      value: (
        <span style={{ display: 'inline-flex', alignItems: 'center' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#10B981" style={{ marginRight: '6px' }}>
            <rect x="3" y="3" width="18" height="18" rx="4" fill="#10B981" stroke="none" />
            <polyline points="9 12 11 14 15 10" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Open to Internship
        </span>
      ),
      highlight: true 
    },
    { label: 'Stack', value: 'MERN / MEAN' },
    { label: 'Graduation', value: 'B.Tech IT — 2027' },
    { label: 'CGPA', value: '7.35 (up to Sem 6)' },
  ];

  return (
    <section id="about" aria-labelledby="about-title">
      <div className="section-header reveal">
        <div className="section-tag">Who I Am</div>
        <h2 className="section-title" id="about-title">
          About <span className="hl">Vrund</span>
        </h2>
      </div>

      <div className="about-inner">
        {/* Avatar */}
        <motion.div
          className="about-avatar-wrap"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg className="about-avatar-ring" viewBox="0 0 300 380" preserveAspectRatio="none" aria-hidden="true" style={{ overflow: 'visible' }}>
            <path 
              id="ringPath" 
              d="M 150 1 L 270 1 A 29 29 0 0 1 299 30 L 299 350 A 29 29 0 0 1 270 379 L 30 379 A 29 29 0 0 1 1 350 L 1 30 A 29 29 0 0 1 30 1 Z" 
              fill="none" 
              stroke="rgba(108, 99, 255, 0.3)" 
              strokeWidth="1" 
              vectorEffect="non-scaling-stroke"
            />
            <circle r="4" fill="#6c63ff" style={{ filter: 'drop-shadow(0 0 8px #6c63ff)' }}>
              <animateMotion dur="8s" repeatCount="indefinite">
                <mpath href="#ringPath" />
              </animateMotion>
            </circle>
          </svg>
          <div className="about-avatar" aria-hidden="true" style={{ padding: 0, overflow: 'hidden' }}>
            <img 
              src="/VRUND.png" 
              alt="Vrund Darji" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>

          {/* Floating badge */}
          <div className="about-badge" aria-label="Open to work">
            <span className="badge-dot" />
            Open to Work
          </div>
        </motion.div>

        {/* Text content */}
        <div className="about-text">
          <motion.h2
            variants={fadeUp} custom={0}
            initial="hidden" whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            Building things that actually work.
          </motion.h2>

          <motion.p
            variants={fadeUp} custom={1}
            initial="hidden" whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            Final-year B.Tech IT student (Batch 2027) at Parul University, Vadodara. I've built 4+ full-stack web applications using the MERN and MEAN stacks — real-time systems with <span className="hl-inline">Socket.IO</span>, secure auth with <span className="hl-inline">JWT</span> &amp; Google OAuth, and production APIs deployed on Vercel and Render.
          </motion.p>

          <motion.p
            variants={fadeUp} custom={2}
            initial="hidden" whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            Strong CS fundamentals in <span className="hl-inline">DSA</span>, OOP, DBMS, and Operating Systems. Currently exploring AWS Cloud Practitioner, Docker, PostgreSQL, and Firebase. Recognized as <span className="hl-inline" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateY(-1px)' }}>
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              Star Performer
            </span> at Oasis Infobyte (AICTE certified). Actively seeking an SDE internship or entry-level role.
          </motion.p>

          {/* Facts grid */}
          <motion.div
            className="about-facts"
            variants={fadeUp} custom={3}
            initial="hidden" whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {facts.map((fact, index) => (
              <div className="fact-item" key={index}>
                <div className="fact-label">{fact.label}</div>
                <div
                  className="fact-value"
                  style={fact.highlight ? { color: 'var(--accent3)' } : {}}
                >
                  {fact.value}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Currently learning pills */}
          <motion.div
            variants={fadeUp} custom={4}
            initial="hidden" whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            style={{ marginTop: '24px' }}
          >
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Currently Exploring
            </p>
            <div className="tech-row" style={{ justifyContent: 'flex-start', gap: '8px', flexWrap: 'wrap' }}>
              {['AWS Cloud', 'Docker', 'PostgreSQL', 'Firebase', 'System Design'].map(item => (
                <span key={item} className="tag learning-tag">{item}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
