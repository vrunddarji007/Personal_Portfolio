import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/* ── 404 Not Found Page ── */
export default function NotFound() {
  return (
    <div className="notfound-page" aria-label="Page not found">
      {/* Background glows */}
      <div className="bg-canvas" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <motion.div
        className="notfound-content"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Glitchy 404 */}
        <div className="notfound-number" aria-hidden="true">
          <span className="notfound-four">4</span>
          <span className="notfound-zero">0</span>
          <span className="notfound-four">4</span>
        </div>

        <h1 className="notfound-title">Page Not Found</h1>
        <p className="notfound-sub">
          Hmm, this route doesn't exist. Maybe it got lost in a merge conflict.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '32px' }}>
          <Link to="/" className="btn-primary">
            ← Go Home
          </Link>
          <Link to="/#contact" className="btn-secondary">
            Contact Me
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
