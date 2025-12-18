import React from 'react';
import { SectionId } from '../types';
import { EXPERIENCE } from '../constants';
import { Terminal, Briefcase, Calendar, ChevronRight } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id={SectionId.EXPERIENCE} className="py-12 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-4 mb-12 text-xl md:text-2xl font-mono">
           <Terminal className="w-6 h-6 md:w-8 md:h-8 text-primary-400" />
           <div className="flex flex-wrap gap-2">
             <span className="text-primary-400 font-bold">user@portfolio:~/experience</span>
             <span className="text-slate-500 font-bold">$ ls -la</span>
           </div>
        </div>

        <div className="space-y-8">
          {EXPERIENCE.map((exp) => (
            <div 
              key={exp.id} 
              className="relative group bg-slate-900/40 backdrop-blur-md border border-slate-800 p-8 rounded-lg hover:border-primary-500/50 transition-all shadow-xl"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Briefcase className="w-6 h-6 text-primary-400" />
                    {exp.company}
                  </h3>
                  <p className="text-primary-400 font-mono mt-1">{exp.role}</p>
                </div>
                <div className="flex items-center gap-2 text-slate-500 font-mono text-sm bg-black/40 px-3 py-1 border border-slate-800 rounded">
                  <Calendar className="w-4 h-4" />
                  {exp.period}
                </div>
              </div>

              <div className="space-y-3">
                {exp.responsibilities.map((resp, idx) => (
                  <div key={idx} className="flex items-start gap-3 group/item">
                    <ChevronRight className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5 group-hover/item:translate-x-1 transition-transform" />
                    <p className="text-slate-300 leading-relaxed">{resp}</p>
                  </div>
                ))}
              </div>
              
              {/* Decorative side accent */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 bg-primary-500/50 rounded-r opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;