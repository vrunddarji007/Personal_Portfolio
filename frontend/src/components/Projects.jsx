import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config';
import {
  IconReact, IconNode, IconNextJS, IconPython,
  IconTS, IconJS, IconMongo, IconAngular, IconFastAPI, IconExpress, IconTailwind,
} from './Icons';

/* ─────────────────────────────────────────────────────
   Projects Section — Vrund's 3 Real Projects
   • Filter tabs: All | React | Angular | Full-Stack
   • Framer Motion card entrance + hover tilt
   • Tech icon pills
   ───────────────────────────────────────────────────── */

const BASE_URL = API_URL.replace('/api', '');

const techIconMap = {
  'react': IconReact, 'react.js': IconReact,
  'next.js': IconNextJS, 'nextjs': IconNextJS,
  'node.js': IconNode, 'nodejs': IconNode, 'node': IconNode,
  'python': IconPython,
  'typescript': IconTS, 'ts': IconTS,
  'javascript': IconJS, 'js': IconJS,
  'mongodb': IconMongo, 'mongo': IconMongo,
  'angular': IconAngular, 'angular 18': IconAngular,
  'fastapi': IconFastAPI, 'flask/fastapi': IconFastAPI,
  'express': IconExpress, 'express.js': IconExpress,
  'tailwind': IconTailwind, 'tailwind css': IconTailwind,
};

function TechIcon({ name }) {
  const key = name.toLowerCase();
  const Icon = techIconMap[key];
  return Icon
    ? <span className="tech-icon-pill" title={name}><Icon size={17} /></span>
    : <span className="tag">{name}</span>;
}

const FALLBACK_PROJECTS = [
  {
    _id: '1',
    title: 'IndiaHomes — Premium Real Estate Marketplace',
    description: 'Production-ready MEAN real estate platform with JWT authentication, Google OAuth login, transactional emails (Nodemailer), multi-image uploads (Multer), and dynamic property search with multi-parameter filtering.',
    gradient: 'linear-gradient(135deg,#1a0a00,#3d1f00,#1a0f0a)',
    stack: ['Angular 18', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Google OAuth', 'JWT'],
    liveUrl: 'https://india-house-kappa.vercel.app/',
    githubUrl: 'https://github.com/vrunddarji007/IndiaHouse',
    imageUrl: '/IndiaHomes Real Estate Marketplace.png',
    ctaLabel: 'Live Demo ↗',
    category: 'angular',
    features: [
      'JWT auth + Google OAuth login',
      'Multi-image property uploads (Multer)',
      'Dynamic multi-parameter property search',
      'Transactional emails via Nodemailer',
    ],
  },
  {
    _id: '2',
    title: 'UrbanNest — Real Estate & Real-Time Messaging Platform',
    description: 'Full-stack MEAN platform with real-time one-to-one messaging via Socket.IO (message persistence, live typing indicators, instant notifications), multi-role JWT & RBAC (Admin, Agent, User), and dual-MongoDB architecture.',
    gradient: 'linear-gradient(135deg,#001a1a,#003d3d,#001f2e)',
    stack: ['Angular 18', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'RxJS', 'JWT'],
    liveUrl: 'https://urban-nest-flax.vercel.app/',
    githubUrl: 'https://github.com/naivedhP2518/UrbanNest',
    imageUrl: '/UrbanNest.png',
    ctaLabel: 'Live Demo ↗',
    category: 'angular',
    features: [
      'Real-time 1-to-1 chat via Socket.IO',
      'Live typing indicators & instant alerts',
      'Multi-role JWT & RBAC (Admin/Agent/User)',
      'Dual-MongoDB auth & app architecture',
    ],
  },
  {
    _id: '3',
    title: 'AI-Powered Interview & Candidate Assessment Platform',
    description: 'AI-powered mock interview and automated resume evaluation platform integrating OpenAI LLM APIs with a Python (Flask/FastAPI) backend, JWT authentication, protected client-side routing, and responsive React.js SPA.',
    gradient: 'linear-gradient(135deg,#0a0f2e,#1a1060,#0d1f3c)',
    stack: ['React.js', 'Python', 'FastAPI', 'OpenAI API', 'JWT', 'Tailwind CSS'],
    liveUrl: 'https://smart-interview-xi.vercel.app/',
    githubUrl: 'https://github.com/devangkshyap/Smart-Interview',
    imageUrl: '/AI Powered Interview Platform.png',
    ctaLabel: 'Live Demo ↗',
    category: 'react',
    features: [
      'AI mock interviews with real-time feedback',
      'Resume analysis with ATS-style scoring',
      'JWT auth with protected routes',
      'Personalized improvement report',
    ],
  },
];

function getProjectFeatures(project) {
  if (Array.isArray(project.features) && project.features.length > 0) {
    return project.features;
  }
  const t = (project.title || '').toLowerCase();
  if (t.includes('interview')) return FALLBACK_PROJECTS[2].features;
  if (t.includes('indiahomes') || t.includes('indiahouse')) return FALLBACK_PROJECTS[0].features;
  if (t.includes('urbannest')) return FALLBACK_PROJECTS[1].features;
  return [];
}

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'React', value: 'react' },
  { label: 'Angular', value: 'angular' },
  { label: 'Full-Stack', value: 'fullstack' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

function ProjectCard({ project, index }) {
  // Removed JS tilt since 3D flip handles hover interaction
  return (
    <motion.article
      className="project-card-wrapper"
      variants={cardVariants}
      custom={index}
    >
      <div className="project-card-inner">
        {/* FRONT SIDE */}
        <div className="project-card-front">
          <div className="project-img-bg" style={{ background: project.gradient || '#1a1f35' }} />
          {project.imageUrl && (
            <img
              src={
                project.imageUrl.startsWith('/uploads/')
                  ? `${BASE_URL}${project.imageUrl}`
                  : project.imageUrl.startsWith('http') || project.imageUrl.startsWith('/')
                    ? project.imageUrl
                    : `${BASE_URL}${project.imageUrl}`
              }
              alt={project.title}
              className="uploaded-project-img"
              loading="lazy"
            />
          )}
          {project.category && project.category !== 'all' && (
            <span className="project-cat-badge">{project.category === 'react' ? 'React' : project.category === 'angular' ? 'Angular' : 'Full-Stack'}</span>
          )}
        </div>

        {/* BACK SIDE */}
        <div className="project-card-back">
          <div className="project-body">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            {getProjectFeatures(project).length > 0 && (
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 14px 0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '5px',
                  fontSize: '12.5px',
                  color: 'var(--text-muted)',
                  lineHeight: 1.4,
                }}
              >
                {getProjectFeatures(project).map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '7px' }}>
                    <span style={{ color: 'var(--accent3, #43e8b8)', fontWeight: 700, flexShrink: 0 }}>✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="project-stack">
              {project.stack.map((tech, i) => (
                <TechIcon name={tech} key={i} />
              ))}
            </div>
            <div className="project-footer">
              <a
                href={project.liveUrl}
                className="btn-sm filled"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
              >
                {project.ctaLabel}
              </a>
              <a
                href={project.githubUrl}
                className="btn-sm outline"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 4 }}>
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    axios.get(`${API_URL}/projects`)
      .then(res => {
        if (res.data.success && res.data.data.length > 0) {
          setProjects(res.data.data);
        }
      })
      .catch(() => { /* use fallback */ });
  }, []);

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter(p => {
        const cat = (p.category || '').toLowerCase();
        if (activeFilter === 'react') return cat === 'react';
        if (activeFilter === 'angular') return cat === 'angular';
        if (activeFilter === 'fullstack') return ['fullstack', 'react', 'angular'].includes(cat);
        return true;
      });

  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="section-header reveal">
        <div className="section-tag">Work</div>
        <h2 className="section-title" id="projects-title">
          My <span className="hl">Projects</span>
        </h2>
        <p className="section-sub">Full-stack applications built with real technologies, shipped and deployed.</p>
      </div>

      {/* Filter tabs */}
      <div className="project-filters" role="tablist" aria-label="Filter projects">
        {FILTERS.map(f => (
          <button
            key={f.value}
            role="tab"
            aria-selected={activeFilter === f.value}
            className={`filter-tab${activeFilter === f.value ? ' active' : ''}`}
            onClick={() => setActiveFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          className="projects-grid"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {filtered.map((project, index) => (
            <ProjectCard key={project._id} project={project} index={index} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
          No projects in this category yet.
        </div>
      )}

      {/* Link to more projects */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '64px' }} className="reveal">
        <Link to="/mini-projects" style={{ textDecoration: 'none', width: '100%', maxWidth: '400px' }}>
          <article className="project-card" style={{ textAlign: 'center', padding: '32px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🧪</div>
            <h3 className="project-title" style={{ fontSize: '20px' }}>Explore More Projects →</h3>
            <p className="project-desc" style={{ marginBottom: 0 }}>Smaller experiments, micro-tools, and weekend hacks.</p>
          </article>
        </Link>
      </div>
    </section>
  );
}

export default Projects;
