import React, { useRef } from 'react';
import { X, Printer, Mail, MapPin, Github, ExternalLink, Award, Code, Briefcase, User } from 'lucide-react';
import { PROJECTS, CERTIFICATES, SKILLS, PROFILE } from '../constants';

interface CVModalProps {
  onClose: () => void;
}

const CVModal: React.FC<CVModalProps> = ({ onClose }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    // Simple print logic - in a real app, you might use a print-specific CSS or library
    const printContent = contentRef.current;
    if (printContent) {
      const originalContents = document.body.innerHTML;
      
      // Create a print container
      const printContainer = document.createElement('div');
      printContainer.innerHTML = printContent.innerHTML;
      printContainer.style.padding = '20px';
      printContainer.style.background = 'white';
      printContainer.style.color = 'black';
      printContainer.className = 'print-container';
      
      document.body.innerHTML = '';
      document.body.appendChild(printContainer);
      
      window.print();
      
      // Restore
      document.body.innerHTML = originalContents;
      window.location.reload(); // Reload to restore React event listeners/state safely
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-xl shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Modal Toolbar */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950/50 rounded-t-xl sticky top-0 z-10">
          <h2 className="text-white font-mono text-sm md:text-base flex items-center">
            <User className="w-4 h-4 mr-2 text-primary-400" />
            CV_Preview_Mode.pdf
          </h2>
          <div className="flex items-center gap-2">
            <button 
              onClick={handlePrint}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors hidden md:flex"
              title="Print CV"
            >
              <Printer className="w-5 h-5" />
            </button>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV Content - Scrollable Area */}
        <div className="overflow-y-auto custom-scrollbar p-6 md:p-10 bg-slate-50" ref={contentRef}>
          <div className="text-slate-900 font-sans max-w-3xl mx-auto space-y-8">
            
            {/* Header */}
            <div className="border-b-2 border-slate-900 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <h1 className="text-4xl font-bold text-slate-900 uppercase tracking-tight">{PROFILE.name}</h1>
                <p className="text-xl text-primary-600 font-medium mt-1">{PROFILE.title}</p>
              </div>
              <div className="text-sm text-slate-600 space-y-1 md:text-right">
                <div className="flex items-center md:justify-end gap-2">
                  <Mail className="w-4 h-4" />
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-primary-600">{PROFILE.email}</a>
                </div>
                <div className="flex items-center md:justify-end gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{PROFILE.location}</span>
                </div>
                <div className="flex items-center md:justify-end gap-2">
                  <Github className="w-4 h-4" />
                  <a href={`https://${PROFILE.github}`} target="_blank" rel="noreferrer" className="hover:text-primary-600">{PROFILE.github}</a>
                </div>
              </div>
            </div>

            {/* About / Profile */}
            <section>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 border-b border-slate-200 pb-1 flex items-center gap-2">
                <User className="w-4 h-4" /> Profile
              </h3>
              <p className="text-slate-700 leading-relaxed text-sm md:text-base">
                {PROFILE.summary}
              </p>
            </section>

            {/* Skills */}
            <section>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 border-b border-slate-200 pb-1 flex items-center gap-2">
                <Code className="w-4 h-4" /> Technical Skills
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {SKILLS.map((group) => (
                  <div key={group.name}>
                    <h4 className="font-semibold text-slate-900 text-sm mb-2">{group.name}</h4>
                    <div className="flex flex-wrap gap-1">
                      {group.items.map((skill) => (
                        <span key={skill} className="bg-slate-200 text-slate-800 text-xs px-2 py-1 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4 border-b border-slate-200 pb-1 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Projects
              </h3>
              <div className="space-y-6">
                {PROJECTS.map((project) => (
                  <div key={project.id} className="relative pl-4 border-l-2 border-slate-200">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-slate-900 text-base">{project.title}</h4>
                      {project.link && (
                        <a href={project.link} className="text-xs text-primary-600 hover:underline flex items-center gap-1">
                          View Live <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-slate-700 text-sm mb-2">{project.description}</p>
                    <p className="text-xs text-slate-500">
                      <span className="font-semibold">Tech Stack:</span> {project.techStack?.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Certificates */}
            <section>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4 border-b border-slate-200 pb-1 flex items-center gap-2">
                <Award className="w-4 h-4" /> Certificates
              </h3>
              <div className="grid gap-4">
                {CERTIFICATES.map((cert) => (
                  <div key={cert.id} className="flex justify-between items-center bg-slate-100 p-3 rounded-lg border border-slate-200">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{cert.title}</h4>
                      <div className="text-xs text-slate-600 mt-1">
                        <span>{cert.issuer}</span> • <span>{cert.date}</span>
                      </div>
                    </div>
                    {cert.credentialUrl && (
                      <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-primary-600">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CVModal;