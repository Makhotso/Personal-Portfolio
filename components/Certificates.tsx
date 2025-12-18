import React from 'react';
import { SectionId } from '../types';
import { CERTIFICATES, SKILLS } from '../constants';
import { Award, CheckCircle2, Terminal } from 'lucide-react';

const Certificates: React.FC = () => {
  return (
    <section id={SectionId.CERTIFICATES} className="py-12 relative font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Terminal Header */}
        <div className="flex items-center gap-4 mb-12 text-xl md:text-2xl font-mono">
           <Terminal className="w-6 h-6 md:w-8 md:h-8 text-primary-400" />
           <div className="flex flex-wrap gap-2">
             <span className="text-primary-400 font-bold">user@portfolio:~/skills/certification</span>
             <span className="text-slate-500 font-bold">$ ls -la</span>
           </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Skills Column */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center font-sans">
              <span className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center mr-4 text-primary-400 border border-white/10">
                <CheckCircle2 className="w-6 h-6" />
              </span>
              Technical Skills
            </h2>
            <div className="space-y-6">
              {SKILLS.map((skillGroup) => (
                <div key={skillGroup.name} className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-primary-500/30 transition-colors">
                  <div className="flex items-center mb-4 text-secondary-400">
                    {skillGroup.icon}
                    <h3 className="ml-3 font-semibold text-white">{skillGroup.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span key={skill} className="px-3 py-1.5 text-sm bg-black/40 rounded-md text-slate-300 border border-white/10 shadow-sm hover:border-primary-500/50 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certificates Column */}
          <div>
             <h2 className="text-3xl font-bold text-white mb-8 flex items-center font-sans">
              <span className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center mr-4 text-secondary-400 border border-white/10">
                <Award className="w-6 h-6" />
              </span>
              Certifications
            </h2>
            <div className="space-y-6">
              {CERTIFICATES.map((cert) => {
                const content = (
                  <>
                    <div className="flex-shrink-0 w-16 h-16 bg-white rounded-lg overflow-hidden border border-white/10 p-1">
                      <img src={cert.imageUrl} alt={cert.issuer} className="w-full h-full object-cover rounded" />
                    </div>
                    <div className="ml-6 flex-1">
                      <h3 className="text-lg font-semibold text-white group-hover:text-primary-400 transition-colors">{cert.title}</h3>
                      <p className="text-slate-400">{cert.issuer}</p>
                      <p className="text-sm text-slate-500 mt-1">Issued: {cert.date}</p>
                    </div>
                    <div className="ml-4">
                       <Award className="w-5 h-5 text-slate-600 group-hover:text-secondary-400 transition-colors" />
                    </div>
                  </>
                );

                return cert.credentialUrl ? (
                  <a 
                    key={cert.id}
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-4 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/30 hover:shadow-lg transition-all group cursor-pointer"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={cert.id} className="flex items-center p-4 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/30 transition-colors group">
                    {content}
                  </div>
                );
              })}
            </div>

            {/* Additional "Learning" blurb */}
            <div className="mt-8 p-6 bg-gradient-to-r from-slate-900/80 to-black/80 backdrop-blur-sm rounded-xl border border-white/10">
                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                    <span className="font-semibold text-white">Continuous Learning:</span> I am currently pursuing advanced topics in Large Language Model (LLM) fine-tuning and agentic workflows to build smarter, more autonomous web experiences.
                </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Certificates;