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
