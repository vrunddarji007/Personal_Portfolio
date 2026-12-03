import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-title" style={{ padding: '80px 20px', textAlign: 'center' }}>
      <div className="section-header reveal">
        <div className="section-tag">Resume</div>
        <h2 className="section-title" id="resume-title">
          My <span className="hl">Resume</span>
        </h2>
        <p className="section-sub" style={{ marginBottom: '40px' }}>
          Want a detailed breakdown of my experience and education? Check out my full resume.
        </p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <Link to="/resume" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            View Full Resume
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
