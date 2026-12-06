import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import BackgroundCanvas from '../components/BackgroundCanvas';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

function Home({ showToast }) {
  const { hash, state } = useLocation();
  const scrolledToSectionRef = useRef(false);

  useEffect(() => {
    const targetId = state?.scrollTo || (hash ? hash.slice(1) : '');
    if (!targetId) {
      if (!scrolledToSectionRef.current) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      return;
    }

    scrolledToSectionRef.current = true;
    const timer = setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      if (hash) {
        window.history.replaceState(null, '', '/');
      }
    }, 80);
    return () => clearTimeout(timer);
  }, [hash, state]);

  return (
    <>
      <BackgroundCanvas />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact showToast={showToast} />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default Home;
