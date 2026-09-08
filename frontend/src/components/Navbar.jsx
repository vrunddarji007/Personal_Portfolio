import { useState, useEffect, useCallback, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ticking = useRef(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'resume', 'contact'];

  const updateActive = useCallback(() => {
    if (!isHome) return;
    const scrollY = window.scrollY + 140;
    setScrolled(window.scrollY > 20);
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && el.offsetTop <= scrollY) {
        setActiveSection(sections[i]);
        return;
      }
    }
    setActiveSection('hero');
  }, [isHome]);

  useEffect(() => {
    if (location.pathname === '/resume') {
      setActiveSection('resume');
      setScrolled(window.scrollY > 20);
    } else {
      updateActive();
    }

    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          if (location.pathname === '/resume') {
            setScrolled(window.scrollY > 20);
          } else {
            updateActive();
          }
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [updateActive, location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (e, id, isPage = false) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveSection(id);

    if (isPage) {
      navigate(`/${id}`);
    } else {
      if (!isHome) {
        navigate(`/#${id}`);
        // Let react-router navigation happen then scroll
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const el = document.getElementById(id);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: y, behavior: 'smooth' });
        } else if (id === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    }
  };

  const links = [
    { id: 'hero', label: 'Home', isPage: false },
    { id: 'about', label: 'About', isPage: false },
    { id: 'skills', label: 'Skills', isPage: false },
    { id: 'projects', label: 'Projects', isPage: false },
    { id: 'experience', label: 'Experience', isPage: false },
    { id: 'contact', label: 'Contact', isPage: false },
  ];

  return (
    <>
      <div className={`nav-wrapper${scrolled ? ' scrolled' : ''}`}>
        <nav aria-label="Main navigation">
          {/* Logo */}
          <a
            href="/"
            className="nav-logo-img-wrap"
            aria-label="Go to home"
            onClick={(e) => handleNavClick(e, 'hero', false)}
          >
            <img src="/VD.png" alt="VD Logo" className="nav-logo-img" />
          </a>
          <div className="nav-divider" aria-hidden="true" />

          {/* Desktop links */}
          <ul className="nav-links" role="menubar">
            {links.map((link) => (
              <li key={link.id} role="none">
                <a
                  href={link.isPage ? `/${link.id}` : `/#${link.id}`}
                  role="menuitem"
                  className={activeSection === link.id ? 'active' : ''}
                  aria-current={activeSection === link.id ? 'true' : undefined}
                  onClick={(e) => handleNavClick(e, link.id, link.isPage)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Action Buttons */}
          <div className="nav-right" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <a
              href="/resume"
              className="nav-cta"
              aria-label="View Resume"
              style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--accent)', border: '1px solid var(--accent)', padding: '8px 20px' }}
              onClick={(e) => handleNavClick(e, 'resume', true)}
            >
              Resume
            </a>
            <a
              href="/#contact"
              className="nav-cta"
              aria-label="Hire me"
              style={{ padding: '9px 24px' }}
              onClick={(e) => handleNavClick(e, 'contact', false)}
            >
              Hire Me
            </a>
          </div>

          {/* Hamburger */}
          <button
            className={`nav-hamburger${menuOpen ? ' open' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <ul>
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.isPage ? `/${link.id}` : `/#${link.id}`}
                className={activeSection === link.id ? 'active' : ''}
                onClick={(e) => handleNavClick(e, link.id, link.isPage)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
            <a href="/resume" className="mobile-cta" style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--accent)', border: '1px solid var(--accent)' }} onClick={(e) => handleNavClick(e, 'resume', true)}>
              Resume
            </a>
            <a href="/#contact" className="mobile-cta" onClick={(e) => handleNavClick(e, 'contact', false)}>
              Hire Me
            </a>
          </div>
        </ul>
      </div>

      {menuOpen && (
        <div
          className="mobile-menu-overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

export default Navbar;
