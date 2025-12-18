import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SectionId } from '../types';

interface HeaderProps {
  activeSection: SectionId;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollTo = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { id: SectionId.HOME, label: '~/home' },
    { id: SectionId.ABOUT, label: '~/about' },
    { id: SectionId.EXPERIENCE, label: '~/exp' },
    { id: SectionId.PROJECTS, label: '~/projects' },
    { id: SectionId.CV, label: '~/cv' },
    { id: SectionId.CERTIFICATES, label: '~/certs' },
    { id: SectionId.CONTACT, label: '~/contact' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 font-mono ${
          isScrolled || isMobileMenuOpen ? 'bg-black/95 border-b border-slate-800 py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Static Brand Logo */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => scrollTo(SectionId.HOME)}
            title="Back to top"
          >
            <span className="text-white font-bold text-sm tracking-tight group-hover:text-primary-400 transition-colors whitespace-nowrap">
              <span className="text-primary-400">&gt;_</span> thato.mphahlele<span className="text-slate-500">.sh</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative group text-sm transition-colors duration-300 py-1 ${
                  activeSection === link.id ? 'text-primary-400' : 'text-slate-500 hover:text-white'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-[2px] bg-primary-400 transition-all duration-300 ease-out shadow-[0_0_12px_#3b82f6] ${
                  activeSection === link.id ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                }`} />
              </button>
            ))}
          </nav>

          <div className="md:hidden flex items-center gap-4">
            <button
              className="p-2 text-slate-300 hover:text-white transition-colors border border-slate-800 bg-black rounded"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black pt-28 px-6 md:hidden font-mono">
          <div className="flex flex-col space-y-6 border-l border-slate-800 pl-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-xl font-bold text-left py-2 ${
                  activeSection === link.id
                    ? 'text-primary-400'
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                <span className="text-slate-700 mr-2">$ cd</span>
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Header;