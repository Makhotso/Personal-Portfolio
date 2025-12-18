import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import { SectionId } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.HOME);

  // Intersection Observer to update active nav link on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '-10% 0px -10% 0px'
      }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="min-h-screen text-slate-300 selection:bg-primary-500 selection:text-white font-sans relative overflow-x-hidden bg-black">
      {/* Global Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-black"></div>
        <div 
            className="absolute inset-0"
            style={{
                backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)',
                backgroundSize: '30px 30px',
                opacity: 0.15
            }}
        ></div>
        <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
                backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
                backgroundSize: '100% 4px'
            }}
        ></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_150%)]"></div>
        <div className="absolute left-[5%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-800 via-primary-400/40 via-slate-800 to-transparent opacity-60"></div>
        <div className="absolute right-[5%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-800 via-primary-400/40 via-slate-800 to-transparent opacity-60"></div>
      </div>

      <div className="relative z-10">
        <Header activeSection={activeSection} />
        
        <main className="pt-16">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Certificates />
          <Contact />
        </main>

        <Footer />
        <AIAssistant />
      </div>
    </div>
  );
};

export default App;