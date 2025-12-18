import React, { useState, useEffect } from 'react';
import { SectionId } from '../types';
import { Terminal, Monitor, Cpu } from 'lucide-react';

interface HeroProps {
  // Prop removed as buttons are no longer present
}

// Cursor scales with font-size using 'em' units
const Cursor = () => (
  <span className="inline-block w-[0.5em] h-[1em] bg-primary-400 ml-[0.1em] -mb-[0.15em] align-baseline animate-cursor-blink shadow-[0_0_12px_rgba(217,70,239,0.8)]" />
);

const Hero: React.FC<HeroProps> = () => {
  // Typing animation states
  const [textName, setTextName] = useState('');
  const [textTitle, setTextTitle] = useState('');
  const [textDesc, setTextDesc] = useState('');
  
  // Track which section is currently being typed to position the cursor
  const [typingStage, setTypingStage] = useState<'init' | 'name' | 'title' | 'desc' | 'complete'>('init');

  useEffect(() => {
    let isMounted = true;

    // Helper to type text word-by-word
    const typeTextWords = async (
      fullText: string, 
      setText: React.Dispatch<React.SetStateAction<string>>, 
      delay: number
    ) => {
      setText('');
      const words = fullText.split(' ');
      let currentText = '';
      
      for (let i = 0; i < words.length; i++) {
        if (!isMounted) break;
        // Add space if not the first word
        currentText += (i > 0 ? ' ' : '') + words[i];
        setText(currentText);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    };

    const runSequence = async () => {
      // Reset
      setTextName('');
      setTextTitle('');
      setTextDesc('');
      setTypingStage('init');

      // Initial delay
      await new Promise(r => setTimeout(r, 800));

      // 1. Name
      if (!isMounted) return;
      setTypingStage('name');
      await typeTextWords('Thato Mphahlele', setTextName, 300);
      await new Promise(r => setTimeout(r, 400));

      // 2. Title
      if (!isMounted) return;
      setTypingStage('title');
      await typeTextWords('Java Developer', setTextTitle, 300);
      await new Promise(r => setTimeout(r, 400));

      // 3. Description
      if (!isMounted) return;
      setTypingStage('desc');
      const descText = "I design and build scalable backend systems with Java and Spring Boot, ensuring seamless integration with modern, user-focused frontend applications.";
      await typeTextWords(descText, setTextDesc, 100);
      await new Promise(r => setTimeout(r, 400));

      // 4. Complete
      if (!isMounted) return;
      setTypingStage('complete');
    };

    runSequence();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id={SectionId.HOME} className="relative min-h-[90vh] flex flex-col justify-center items-center px-4 sm:px-6 overflow-hidden">
      
      <div className="w-full max-w-5xl mx-auto text-center z-10 animate-fade-in font-mono">
        
        <h1 className="text-5xl md:text-7xl font-normal font-montserrat text-white mb-4 tracking-tight min-h-[1.2em] flex justify-center items-center">
          {textName}
          {typingStage === 'name' && <Cursor />}
        </h1>

        <h2 className="text-2xl md:text-4xl font-light text-primary-400 mb-8 font-mono min-h-[1.5em] flex justify-center items-center">
            {textTitle}
            {typingStage === 'title' && <Cursor />}
        </h2>
        
        <div className="min-h-[120px] md:min-h-[80px] mb-12 flex justify-center items-start">
             <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed font-montserrat font-light">
              {textDesc}
              {typingStage === 'desc' && <Cursor />}
            </p>
        </div>

        {/* Skills Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-slate-500/30 pt-16 transition-all duration-1000 delay-300 ${typingStage === 'complete' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="p-7 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-blue-400/60 hover:bg-slate-800 transition-all group shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)] hover:shadow-blue-500/10">
              <Monitor className="w-10 h-10 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform drop-shadow-[0_0_10px_rgba(96,165,250,0.4)]" />
              <h3 className="text-white font-bold mb-2 text-xl tracking-wide">Frontend</h3>
              <p className="text-slate-400 text-sm font-mono tracking-tight">React, Tailwind, Next.js</p>
          </div>

          <div className="p-7 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-primary-400/60 hover:bg-slate-800 transition-all group shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)] hover:shadow-primary-500/10">
              <Cpu className="w-10 h-10 text-primary-400 mx-auto mb-4 group-hover:scale-110 transition-transform drop-shadow-[0_0_10px_rgba(217,70,239,0.4)]" />
              <h3 className="text-white font-bold mb-2 text-xl tracking-wide">Backend</h3>
              <p className="text-slate-400 text-sm font-mono tracking-tight">Java, Spring Boot, MySQL</p>
          </div>

          <div className="p-7 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-green-400/60 hover:bg-slate-800 transition-all group shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)] hover:shadow-green-500/10">
              <Terminal className="w-10 h-10 text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform drop-shadow-[0_0_10px_rgba(74,222,128,0.4)]" />
              <h3 className="text-white font-bold mb-2 text-xl tracking-wide">DevOps</h3>
              <p className="text-slate-400 text-sm font-mono tracking-tight">Git, Maven, Vercel</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;