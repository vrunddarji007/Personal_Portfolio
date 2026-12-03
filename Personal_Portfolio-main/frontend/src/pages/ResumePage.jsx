import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackgroundCanvas from '../components/BackgroundCanvas';

const RESUME_PATH = '/Vrund_Darji_Resume.pdf';

export default function ResumePage() {
  const [pdfError, setPdfError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <BackgroundCanvas />
      <Navbar />
      
      <main style={{ flex: 1, paddingTop: '140px', paddingBottom: '80px', position: 'relative', zIndex: 1 }}>
        <section id="resume-page" aria-labelledby="resume-title" style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          
          <div className="section-header reveal visible">
            <div className="section-tag">Resume</div>
            <h1 className="section-title" id="resume-title" style={{ marginBottom: '16px' }}>
              My <span className="hl">Resume</span>
            </h1>
            <p className="section-sub" style={{ marginBottom: '40px' }}>
              View my full background or download the PDF for your records.
            </p>
          </div>

          <motion.div
            className="resume-container"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: '900px', margin: '0 auto' }}
          >
            {/* Action buttons */}
            <div className="resume-actions">
              <a
                href={RESUME_PATH}
                download="Vrund_Darji_Resume.pdf"
                className="btn-primary"
                aria-label="Download resume PDF"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download PDF
              </a>
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                aria-label="Open resume in new tab"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                Open in New Tab
              </a>
            </div>

            {/* PDF embed — hidden on mobile, shown on desktop */}
            <div className="resume-viewer">
              {!pdfError ? (
                <object
                  data={RESUME_PATH}
                  type="application/pdf"
                  className="resume-embed"
                  aria-label="Vrund Darji's resume"
                  onError={() => setPdfError(true)}
                >
                  <div className="resume-fallback">
                    <p style={{ fontSize: '48px', marginBottom: '16px' }}>📄</p>
                    <p style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>PDF viewer not supported</p>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                      Your browser doesn't support inline PDF viewing.
                    </p>
                    <a href={RESUME_PATH} download className="btn-primary">
                      Download Resume PDF
                    </a>
                  </div>
                </object>
              ) : (
                <div className="resume-fallback">
                  <p style={{ fontSize: '48px', marginBottom: '16px' }}>📄</p>
                  <p style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>Resume not found</p>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                    Please drop <code>Vrund_Darji_Resume.pdf</code> into <code>frontend/public/</code> to enable the viewer.
                  </p>
                </div>
              )}
            </div>

            {/* Mobile download prompt */}
            <div className="resume-mobile-prompt">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📄</div>
              <p style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px', color: 'var(--text)' }}>
                Vrund Darji — Resume
              </p>
              <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                For the best viewing experience, download or open in a new tab.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href={RESUME_PATH} download className="btn-primary">Download PDF</a>
                <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className="btn-secondary">Open in Tab</a>
              </div>
            </div>

          </motion.div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
