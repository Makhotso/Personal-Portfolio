import React, { useState } from 'react';
import { Project, SectionId } from '../types';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, Sparkles, ArrowLeft, Terminal, Download, FileText, CheckCircle2, Loader2 } from 'lucide-react';
import { generateResumePDF } from '../utils/pdfGenerator';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  const handleDownloadCV = async () => {
    setIsDownloading(true);
    // Simulate a small delay for better UX (as if "processing")
    await new Promise(resolve => setTimeout(resolve, 800));
    generateResumePDF();
    setIsDownloading(false);
  };

  return (
    <section className="relative font-mono">
       
      {/* Projects Section */}
      <div id={SectionId.PROJECTS} className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-4 mb-12 text-xl md:text-2xl">
           <Terminal className="w-6 h-6 md:w-8 md:h-8 text-primary-400" />
           <div className="flex flex-wrap gap-2">
             <span className="text-primary-400 font-bold">user@portfolio:~/projects</span>
             <span className="text-slate-500 font-bold">$ ls -la</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {PROJECTS.map((project: Project) => (
            <div 
              key={project.id} 
              className="group relative bg-black/80 border border-slate-800 hover:border-primary-500 transition-all duration-300"
            >
              <div 
                className="aspect-video overflow-hidden relative cursor-pointer border-b border-slate-800"
                onClick={() => openModal(project)}
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform grayscale-[50%] group-hover:grayscale-0 transition-all"
                />
                {/* Overlay Text */}
                <div className="absolute top-4 left-4 z-20 bg-black/80 px-2 py-1 border border-slate-700 text-xs text-primary-400">
                    ID: {project.id}
                </div>
              </div>

              <div className="p-6">
                <h3 
                  className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors cursor-pointer"
                  onClick={() => openModal(project)}
                >
                  {project.title}
                </h3>
                
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {project.techStack?.map((tech) => (
                     <span key={tech} className="text-[10px] text-slate-400 px-1.5 py-0.5 border border-slate-800 bg-slate-900/50">
                        {tech}
                     </span>
                  ))}
                </div>
                
                <p className="text-slate-400 mb-6 text-sm leading-relaxed line-clamp-3 font-sans">
                  {project.description}
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                  <span 
                    onClick={() => openModal(project)}
                    className="text-xs text-primary-400 hover:text-white cursor-pointer hover:underline"
                  >
                    [View Details]
                  </span>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-400 hover:text-white cursor-pointer hover:underline">
                      [Live Demo]
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CV Section */}
      <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section id={SectionId.CV} className="scroll-mt-28">
           
           <div className="flex items-center gap-4 mb-12 text-xl md:text-2xl font-mono">
              <Terminal className="w-6 h-6 md:w-8 md:h-8 text-primary-400" />
              <div className="flex flex-wrap gap-2">
                <span className="text-primary-400 font-bold">user@portfolio:~/cv</span>
                <span className="text-slate-500 font-bold">$ ls -la</span>
              </div>
           </div>

           <div className="flex flex-col items-center justify-center animate-fade-in">
              <div className="w-full max-w-4xl bg-[#0c0c0c] rounded-xl overflow-hidden border border-slate-800 shadow-2xl relative group">
                {/* Glowing border effect on hover */}
                <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

                {/* Terminal Title Bar */}
                <div className="bg-slate-900/80 px-4 py-4 border-b border-slate-800 flex items-center justify-center">
                   <div className="text-lg md:text-xl font-mono flex items-center gap-3 text-primary-400 animate-pulse font-bold tracking-wider">
                      {'>_'} bash — GET CV
                   </div>
                </div>

                {/* Terminal Content */}
                <div className="p-6 md:p-8 font-mono text-sm">
                   
                   {/* Command Simulation */}
                   <div className="mb-8 space-y-2 font-mono">
                      <div className="flex items-center gap-2 flex-wrap">
                         <span className="text-green-400 font-bold">user@portfolio:~$</span>
                         <span className="text-blue-400">wget</span>
                         <span className="text-slate-300">--content-disposition https://thato.dev/resume.pdf</span>
                      </div>
                      <div className="text-slate-500">Resolving thato.dev... connected.</div>
                      <div className="text-slate-500">HTTP request sent, awaiting response... 200 OK</div>
                      <div className="text-slate-500">Length: 2.4MB [application/pdf]</div>
                      <div className="text-slate-500 flex items-center gap-2">
                         Saving to: ‘Thato_Mphahlele_CV.pdf’
                      </div>
                      <div className="text-green-400 mt-2">
                         100% [==================================================>] 2.4MB --.-KB/s    in 0.04s
                      </div>
                   </div>

                   {/* Download Action Box */}
                   <div className="bg-slate-900/40 border border-slate-800 border-dashed rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-6 transition-colors hover:border-slate-700">
                      
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
                            <FileText className="w-6 h-6 text-primary-400" />
                         </div>
                         <div>
                            <h3 className="text-white font-bold text-lg font-montserrat">Thato_Mphahlele_CV.pdf</h3>
                            <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 font-montserrat">
                               <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> Verified</span>
                               <span>2.4 MB</span>
                               <span>PDF</span>
                            </div>
                         </div>
                      </div>

                      <button 
                         onClick={handleDownloadCV}
                         disabled={isDownloading}
                         className="w-full md:w-auto px-8 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-bold transition-all shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 hover:scale-[1.02] flex items-center justify-center gap-2 group/btn disabled:opacity-70 disabled:cursor-wait font-montserrat"
                      >
                         {isDownloading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                         ) : (
                            <Download className="w-4 h-4 group-hover/btn:animate-bounce" />
                         )}
                         <span>{isDownloading ? 'Generating...' : 'Download File'}</span>
                      </button>
                   </div>

                </div>
              </div>
           </div>

        </section>
      </div>

      {/* Full Screen Project Detail View */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 overflow-y-auto animate-fade-in font-mono"
        >
          {/* Navigation Header */}
          <div className="sticky top-0 z-10 bg-black border-b border-slate-800 px-6 py-4 flex items-center justify-between">
            <div className="text-slate-500 text-sm">
                Reading: {selectedProject.title}.txt
            </div>
            <button 
              onClick={closeModal}
              className="flex items-center px-4 py-2 border border-slate-700 hover:bg-slate-800 text-white transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              cd ..
            </button>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Image Section */}
                <div className="space-y-4">
                     <div className="border border-slate-700 p-1 bg-slate-900">
                        <img 
                        src={selectedProject.imageUrl} 
                        alt={selectedProject.title} 
                        className="w-full h-auto opacity-90"
                        />
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-900/50 p-4 border border-slate-800">
                            <h4 className="text-purple-400 text-xs uppercase mb-2">Stack</h4>
                            <div className="flex flex-wrap gap-2">
                                {selectedProject.techStack?.map(tech => (
                                    <span key={tech} className="text-xs text-slate-300 bg-black px-2 py-1 border border-slate-800">{tech}</span>
                                ))}
                            </div>
                        </div>
                         <div className="bg-slate-900/50 p-4 border border-slate-800">
                            <h4 className="text-blue-400 text-xs uppercase mb-2">Links</h4>
                            <div className="flex flex-col gap-1 text-sm">
                                {selectedProject.link && <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white hover:underline truncate">{selectedProject.link}</a>}
                                {selectedProject.githubBackend && <a href={selectedProject.githubBackend} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white hover:underline truncate">Backend Repo</a>}
                                {selectedProject.githubFrontend && <a href={selectedProject.githubFrontend} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white hover:underline truncate">Frontend Repo</a>}
                            </div>
                        </div>
                     </div>
                </div>

                {/* Text Content */}
                <div className="space-y-8 font-sans">
                  <div>
                     <h1 className="text-3xl font-bold text-white mb-2 font-mono">{selectedProject.title}</h1>
                     <p className="text-slate-500 text-sm">{selectedProject.description}</p>
                  </div>
                  
                  <div className="space-y-6 text-slate-300 text-sm leading-relaxed border-l border-slate-800 pl-6">
                     <p>{selectedProject.longDescription}</p>
                     
                     {selectedProject.problemStatement && (
                         <div>
                             <h4 className="text-red-400 font-bold mb-1 font-mono">&gt; PROBLEM:</h4>
                             <p>{selectedProject.problemStatement}</p>
                         </div>
                     )}

                     {selectedProject.solution && (
                         <div>
                             <h4 className="text-green-400 font-bold mb-1 font-mono">&gt; SOLUTION:</h4>
                             <p>{selectedProject.solution}</p>
                         </div>
                     )}
                  </div>
                </div>

             </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;