import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import BackgroundCanvas from '../components/BackgroundCanvas';
import { API_URL } from '../config';

const FALLBACK_MINI_PROJECTS = [
  {
    _id: 'mp-1',
    title: 'E-commerce Website',
    desc: 'A responsive e-commerce web application with modern UI/UX principles, product showcasing, and clean navigation.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    icon: '🛒',
    bgGradient: 'linear-gradient(135deg, #1f1c2c, #928DAB)',
    liveUrl: 'https://vrunddarji007.github.io/E-commerce-Website/',
    githubUrl: 'https://github.com/vrunddarji007/E-commerce-Website',
    imageUrl: '/E-commerce Website.png',
    order: 0,
    features: [
      'Responsive product showcase & grid layout',
      'Category navigation & interactive UI',
      'Clean modern CSS3 styling & hover states',
      'Mobile-friendly layout across screen sizes',
    ],
  },
  {
    _id: 'mp-2',
    title: 'OIBSIP Temperature Converter',
    desc: 'An intuitive temperature conversion tool supporting Celsius, Fahrenheit, and Kelvin with real-time dynamic UI updates.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    icon: '🌡️',
    bgGradient: 'linear-gradient(135deg, #FF4B2B, #FF416C)',
    liveUrl: 'https://vrunddarji007.github.io/OIBSIP-Temperature-Converter/',
    githubUrl: 'https://github.com/vrunddarji007/OIBSIP-Temperature-Converter',
    imageUrl: '/OIBSIP Temperature Converter.png',
    order: 1,
    features: [
      'Instant Celsius, Fahrenheit & Kelvin conversion',
      'Real-time dynamic UI updates on input',
      'Input validation & clear reset controls',
      'Lightweight, zero-dependency Vanilla JS',
    ],
  },
  {
    _id: 'mp-3',
    title: 'Mack EV Conversions',
    desc: 'A sleek, modern landing page for an Electric Vehicle conversion business, focusing on sustainability and high performance.',
    tags: ['Web Design', 'UI/UX', 'CSS3'],
    icon: '⚡',
    bgGradient: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
    liveUrl: 'https://vrunddarji007.github.io/Mack-EV-Conversions/',
    githubUrl: 'https://github.com/vrunddarji007/Mack-EV-Conversions',
    imageUrl: '/Mack EV Conversions.png',
    order: 2,
    features: [
      'Sleek EV conversion landing page UI',
      'Performance & sustainability highlight sections',
      'Custom CSS3 animations & responsive design',
      'Clean typography & call-to-action layout',
    ],
  },
];

function getMiniProjectFeatures(mp) {
  if (Array.isArray(mp.features) && mp.features.length > 0) {
    return mp.features;
  }
  const t = (mp.title || '').toLowerCase();
  if (t.includes('e-commerce') || t.includes('ecommerce')) return FALLBACK_MINI_PROJECTS[0].features;
  if (t.includes('temperature')) return FALLBACK_MINI_PROJECTS[1].features;
  if (t.includes('mack') || t.includes('ev')) return FALLBACK_MINI_PROJECTS[2].features;
  return [];
}

function MiniProjects() {
  const [miniProjects, setMiniProjects] = useState(FALLBACK_MINI_PROJECTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_URL}/settings`)
      .then(res => {
        if (res.data.success && res.data.data.miniProjects?.length > 0) {
          setMiniProjects(res.data.data.miniProjects.sort((a, b) => (a.order || 0) - (b.order || 0)));
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px', position: 'relative' }}>
      <BackgroundCanvas />
      
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
          <div>
            <Link to="/" state={{ scrollTo: 'projects' }} className="section-tag" style={{ margin: '0 0 16px 0', display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
              ← Back to Projects
            </Link>
            <h1 className="section-title" style={{ margin: '0' }}>More <span className="hl">Projects</span></h1>
            <p className="section-sub" style={{ margin: '12px 0 0 0', textAlign: 'left' }}>
              Smaller experiments, micro-tools, and weekend hacks.
            </p>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>Loading more projects...</div>
        ) : miniProjects.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No more projects found.</div>
        ) : (
          <div className="projects-grid">
            {miniProjects.map((mp, index) => (
              <article key={mp._id || index} className="project-card-wrapper reveal visible" style={{ transitionDelay: `${index * 0.1}s` }}>
                <div className="project-card-inner">
                  {/* FRONT SIDE */}
                  <div className="project-card-front">
                    <div className="project-img-bg" style={{ background: mp.bgGradient || 'linear-gradient(135deg, rgba(108,99,255,0.15) 0%, rgba(67,232,184,0.08) 100%)' }}></div>
                    {mp.imageUrl ? (
                      <img
                        src={
                          mp.imageUrl.startsWith('/uploads/')
                            ? `${API_URL.replace('/api', '')}${mp.imageUrl}`
                            : mp.imageUrl.startsWith('http') || mp.imageUrl.startsWith('/')
                              ? mp.imageUrl
                              : `${API_URL.replace('/api', '')}${mp.imageUrl}`
                        }
                        alt={mp.title}
                        className="uploaded-project-img"
                        loading="lazy"
                      />
                    ) : (
                      <div className="project-img-icon" style={{ zIndex: 1, fontSize: '56px', filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.4))' }}>
                        {mp.icon || '🧪'}
                      </div>
                    )}
                  </div>
                  
                  {/* BACK SIDE */}
                  <div className="project-card-back">
                    <div className="project-body">
                      <h3 className="project-title" style={{ fontSize: '18px' }}>{mp.title}</h3>
                      <p className="project-desc" style={{ fontSize: '15px' }}>{mp.desc}</p>
                      {getMiniProjectFeatures(mp).length > 0 && (
                        <ul
                          style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: '0 0 12px 0',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px',
                            fontSize: '13.5px',
                            color: 'var(--text-muted)',
                            lineHeight: 1.4,
                          }}
                        >
                          {getMiniProjectFeatures(mp).map((feat, idx) => (
                            <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                              <span style={{ color: 'var(--accent3, #43e8b8)', fontWeight: 700, flexShrink: 0 }}>✓</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="project-stack">
                        {(mp.tags || []).map((tag, tIdx) => (
                          <span className="tag" key={tIdx}>{tag}</span>
                        ))}
                      </div>
                      
                      <div className="project-footer">
                        {mp.liveUrl && (
                          <a href={mp.liveUrl} className="btn-sm filled" target="_blank" rel="noopener noreferrer">
                            Live Demo ↗
                          </a>
                        )}
                        {mp.githubUrl && (
                          <a href={mp.githubUrl} className="btn-sm outline" target="_blank" rel="noopener noreferrer">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 4 }}>
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default MiniProjects;
