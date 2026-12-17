import { motion } from 'framer-motion';
import {
  IconFrontend, IconBackend, IconDatabase, IconCloud,
  IconJS, IconTS, IconReact, IconNode, IconMongo,
  IconAngular, IconNextJS, IconPython, IconJava, IconHTML, IconCSS,
  IconTailwind, IconExpress, IconGitHub,
} from './Icons';

/* ────────────────────────────────────────────────
   Skills Section — Vrund Darji (6 categories)
   Languages / Frontend / Backend / DB / CS / Tools
   ──────────────────────────────────────────────── */

function CsIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#a78bfa' }}>
      <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" />
    </svg>
  );
}

function ToolsIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#fb923c' }}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

const SKILL_GROUPS = [
  {
    id: 'languages',
    icon: <IconFrontend size={22} />,
    bg: 'rgba(108,99,255,0.12)',
    name: 'Languages',
    desc: 'Core programming languages forming the foundation of every project I build.',
    tags: ['JavaScript', 'TypeScript', 'Java', 'Python', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    icon: <IconFrontend size={22} />,
    bg: 'rgba(99,179,237,0.12)',
    name: 'Frontend',
    desc: 'Building reactive, responsive, accessible interfaces with modern frameworks.',
    tags: ['React.js', 'Next.js', 'Angular 18', 'Tailwind CSS', 'RxJS'],
  },
  {
    id: 'backend',
    icon: <IconBackend size={22} />,
    bg: 'rgba(67,232,184,0.1)',
    name: 'Backend & APIs',
    desc: 'Designing robust REST APIs, real-time systems, and secure auth flows.',
    tags: ['Node.js', 'Express.js', 'Socket.IO', 'JWT + RBAC', 'Flask/FastAPI', 'REST APIs'],
  },
  {
    id: 'databases',
    icon: <IconDatabase size={22} />,
    bg: 'rgba(255,101,132,0.1)',
    name: 'Databases',
    desc: 'Modeling data with MongoDB and MySQL, optimizing queries with indexing.',
    tags: ['MongoDB', 'MySQL', 'Mongoose', 'Aggregations'],
  },
  {
    id: 'cs',
    icon: <CsIcon size={22} />,
    bg: 'rgba(167,139,250,0.1)',
    name: 'CS Fundamentals',
    desc: 'Strong theoretical foundations that make me a better problem solver.',
    tags: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'System Design'],
  },
  {
    id: 'tools',
    icon: <ToolsIcon size={22} />,
    bg: 'rgba(251,146,60,0.1)',
    name: 'Tools & Platforms',
    desc: 'Full professional workflow from local dev to production deployment.',
    tags: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render', 'VS Code'],
  },
];

const TECH_PILLS = [
  { Icon: IconJS, label: 'JavaScript' },
  { Icon: IconTS, label: 'TypeScript' },
  { Icon: IconJava, label: 'Java' },
  { Icon: IconPython, label: 'Python' },
  { Icon: IconReact, label: 'React.js' },
  { Icon: IconAngular, label: 'Angular 18' },
  { Icon: IconNextJS, label: 'Next.js' },
  { Icon: IconNode, label: 'Node.js' },
  { Icon: IconMongo, label: 'MongoDB' },
  { Icon: IconHTML, label: 'HTML5' },
  { Icon: IconCSS, label: 'CSS3' },
  { Icon: IconTailwind, label: 'Tailwind' },
];

const LEARNING_PILLS = ['AWS Cloud Practitioner', 'Docker', 'PostgreSQL', 'Firebase', 'System Design'];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1, y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <div className="section-header reveal">
        <div className="section-tag">Expertise</div>
        <h2 className="section-title" id="skills-title">
          Skills &amp; <span className="hl">Technology</span>
        </h2>
        <p className="section-sub">Full-spectrum development — from CS fundamentals to production deployment.</p>
      </div>

      {/* 6-column responsive grid */}
      <motion.div
        className="skills-grid skills-grid-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {SKILL_GROUPS.map((skill) => (
          <motion.div className="skill-card" key={skill.id} variants={cardVariants}>
            <div className="skill-icon" style={{ background: skill.bg }}>
              {skill.icon}
            </div>
            <div className="skill-name">{skill.name}</div>
            <div className="skill-desc">{skill.desc}</div>
            <div className="skill-tags">
              {skill.tags.map((tag, i) => (
                <span className="tag" key={i}>{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Tech icon row */}
      <motion.div
        className="tech-row reveal"
        style={{ marginTop: '56px' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {TECH_PILLS.map(({ Icon, label }, i) => (
          <div
            className="tech-pill"
            key={i}
            title={label}
            aria-label={label}
            style={{ padding: '12px', borderRadius: '999px', gap: 0 }}
          >
            <Icon size={22} />
          </div>
        ))}
      </motion.div>

      {/* Currently learning */}
      <motion.div
        style={{ marginTop: '32px', textAlign: 'center' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="learning-label">🔬 Currently Exploring</p>
        <div className="tech-row" style={{ justifyContent: 'center', marginTop: '10px', flexWrap: 'wrap' }}>
          {LEARNING_PILLS.map((pill, i) => (
            <span key={i} className="tag learning-tag">{pill}</span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Skills;
