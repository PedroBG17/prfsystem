import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Background3D from './components/Background3D';
import { WelcomeScreen } from './components/WelcomeScreen';
import './index.css';

function App() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Lock scroll loop
    if (!showContent) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [showContent]);

  return (
    <>
      <WelcomeScreen onComplete={() => setShowContent(true)} />

      <Background3D />
      <div className="bg-grid"></div>

      <div style={{ opacity: showContent ? 1 : 0, transition: 'opacity 1s ease-in-out' }}>
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Projects />
          <TechStack />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
