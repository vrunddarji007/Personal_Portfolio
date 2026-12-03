import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* ──────────────────────────────────────────────────────────
   Experience Section — Vertical animated timeline
   • Work: Oasis Infobyte Internship
   • Education: Parul University + Modi Boarding School
   • Certifications block
   ────────────────────────────────────────────────────────── */

const TIMELINE = [
  {
    type: 'work',
    emoji: '🏢',
    role: 'Web Development Intern',
    org: 'Oasis Infobyte',
    period: 'Sep – Oct 2025',
    badge: '⭐ Star Performer',
    badgeColor: '#f7c948',
    points: [
      'Built 3 fully responsive web pages using HTML5, CSS3, and Vanilla JavaScript — delivered ahead of the 2-week deadline.',
      'Used Git & GitHub for version control; participated in daily standups and code reviews following Agile practices.',
      'Recognized as Star Performer (top performer among intern cohort, AICTE certified — Ref: OIB/R1/IP269).',
    ],
  },
  {
    type: 'education',
    emoji: '🎓',
    role: 'B.Tech — Information Technology Engineering',
    org: 'Parul University, Vadodara',
    period: '2023 – 2027',
    badge: 'CGPA 7.35',
    badgeColor: '#43e8b8',
    points: [
      'Strong CS fundamentals: DSA, OOP, DBMS, Operating Systems, System Design Fundamentals.',
      'Hands-on experience building 4+ full-stack web applications using MERN & MEAN stacks.',
      'Currently in final year (Batch 2027), up to Semester 6.',
    ],
  },
  {
    type: 'education',
    emoji: '🏫',
    role: 'Class 12th — Science',
    org: 'Modi Boarding School, Rajkot',
    period: '2022 – 2023',
    badge: null,
    points: [
      'Completed Class 12 with a science background, building the analytical foundation for engineering.',
    ],
  },
];

const CERTIFICATIONS = [
  {
    emoji: '⭐',
    title: 'Star Performer Recognition',
    issuer: 'AICTE — Oasis Infobyte Internship',
    date: 'Oct 2025',
    detail: 'Top performer among intern cohort · Ref: OIB/R1/IP269',
  },
  {
    emoji: '📜',
    title: 'Introduction to Front End Development',
    issuer: 'Simplilearn SkillUp',
    date: 'Sep 2025',
    detail: 'Certificate Code: 9027850',
  },
];

function TimelineItem({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const isLeft = index % 2 === 0;

  return (
    <div className="timeline-row" ref={ref}>
      {/* Left content (even) */}
      <motion.div
        className={`timeline-content ${isLeft ? 'left' : 'right-placeholder'}`}
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {isLeft && (
          <div className="timeline-card">
            <div className="timeline-card-header">
              <span className="timeline-emoji">{item.emoji}</span>
              <div>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-org">{item.org}</p>
              </div>
            </div>
            {item.badge && (
              <span className="timeline-badge" style={{ borderColor: item.badgeColor, color: item.badgeColor }}>
                {item.badge}
              </span>
            )}
            <ul className="timeline-points">
              {item.points.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
        )}
      </motion.div>

      {/* Center dot + period */}
      <div className="timeline-center">
        <motion.div
          className={`timeline-dot ${item.type}`}
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
        />
        <span className="timeline-period">{item.period}</span>
      </div>

      {/* Right content (odd) */}
      <motion.div
        className={`timeline-content ${!isLeft ? 'right' : 'left-placeholder'}`}
        initial={{ opacity: 0, x: !isLeft ? 40 : -40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {!isLeft && (
          <div className="timeline-card">
            <div className="timeline-card-header">
              <span className="timeline-emoji">{item.emoji}</span>
              <div>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-org">{item.org}</p>
              </div>
            </div>
            {item.badge && (
              <span className="timeline-badge" style={{ borderColor: item.badgeColor, color: item.badgeColor }}>
                {item.badge}
              </span>
            )}
            <ul className="timeline-points">
              {item.points.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
        )}
      </motion.div>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="section-header reveal">
        <div className="section-tag">Journey</div>
        <h2 className="section-title" id="experience-title">
          Experience &amp; <span className="hl">Education</span>
        </h2>
        <p className="section-sub">My professional journey, academic background, and key milestones.</p>
      </div>

      {/* Timeline */}
      <div className="timeline-wrapper">
        <div className="timeline-line" aria-hidden="true" />
        {TIMELINE.map((item, index) => (
          <TimelineItem key={index} item={item} index={index} />
        ))}
      </div>

      {/* Certifications */}
      <motion.div
        className="certs-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <h3 className="certs-title">🏆 Certifications &amp; Achievements</h3>
        <div className="certs-grid">
          {CERTIFICATIONS.map((cert, i) => (
            <div className="cert-card" key={i}>
              <span className="cert-emoji">{cert.emoji}</span>
              <div>
                <p className="cert-name">{cert.title}</p>
                <p className="cert-issuer">{cert.issuer} · {cert.date}</p>
                {cert.detail && <p className="cert-detail">{cert.detail}</p>}
              </div>
            </div>
          ))}
          <div className="cert-card learning-card">
            <span className="cert-emoji">🔬</span>
            <div>
              <p className="cert-name">Currently Strengthening</p>
              <p className="cert-detail">DSA, System Design Fundamentals, AWS Cloud Practitioner, Docker, PostgreSQL</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Experience;
