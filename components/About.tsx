import React, { useState, useEffect } from 'react';
import { SectionId } from '../types';
import { User, Code, Globe, Coffee, Terminal } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id={SectionId.ABOUT} className="py-12 relative font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Terminal-like Header */}
        <div className="flex items-center gap-4 mb-12 text-xl md:text-2xl">
           <Terminal className="w-6 h-6 md:w-8 md:h-8 text-primary-400" />
           <div className="flex flex-wrap gap-2">
             <span className="text-primary-400 font-bold">user@portfolio:~/about</span>
             <span className="text-slate-500 font-bold">$ cat README.md</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            
            {/* Left Column: Stats/Info Box */}
            <div className="md:col-span-4 space-y-6">
                <div className="bg-black/40 backdrop-blur-md border border-slate-800 p-6 rounded-sm shadow-2xl shadow-primary-500/5">
                    <h3 className="text-white font-bold mb-4 border-b border-slate-800 pb-2 flex justify-between">
                        <span>METADATA</span>
                        <span className="text-xs text-slate-500">readonly</span>
                    </h3>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-slate-500">Name:</span>
                            <span className="text-purple-400">Thato Mphahlele</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-slate-500">Role:</span>
                            <span className="text-blue-400">Java Developer</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">Location:</span>
                            <span className="text-green-400">Johannesburg, ZA</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">Status:</span>
                            <span className="text-yellow-400 animate-pulse">Available</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-slate-500">Uptime:</span>
                            <span className="text-slate-300">2 Years Exp</span>
                        </div>
                    </div>
                </div>

                 <div className="bg-black/40 backdrop-blur-md border border-slate-800 p-6 rounded-sm">
                     <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                             <Code className="w-5 h-5 text-primary-400" />
                             <span className="text-sm">Clean Architecture</span>
                        </div>
                        <div className="flex items-center gap-3">
                             <Globe className="w-5 h-5 text-blue-400" />
                             <span className="text-sm">Full Stack Integration</span>
                        </div>
                         <div className="flex items-center gap-3">
                             <User className="w-5 h-5 text-green-400" />
                             <span className="text-sm">User Centric</span>
                        </div>
                         <div className="flex items-center gap-3">
                             <Coffee className="w-5 h-5 text-yellow-400" />
                             <span className="text-sm">Problem Solver</span>
                        </div>
                     </div>
                 </div>
            </div>

            {/* Right Column: See-through Text Field */}
            <div className="md:col-span-8">
                <div className="relative group">
                    {/* The "See-Through Text Field" Container */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                    
                    <div className="relative bg-black/20 backdrop-blur-[2px] border border-slate-800 rounded-lg overflow-hidden flex flex-col min-h-[400px]">
                        {/* Terminal Header Bar with colourful flashing README.md - Increased Font Size */}
                        <div className="bg-slate-900/40 border-b border-slate-800 px-4 py-3 flex items-center justify-center">
                            <span className="text-sm md:text-base font-bold uppercase tracking-[0.3em] bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-400 animate-pulse">
                                README.md
                            </span>
                        </div>
                        
                        {/* Content Area - Increased Font Size from text-lg to text-xl/text-2xl */}
                        <div className="p-8 md:p-12 space-y-10 text-slate-300 leading-relaxed text-xl md:text-2xl">
                            <p className="relative">
                                <span className="absolute -left-8 text-primary-500 font-bold opacity-50">&gt;</span>
                                I am a dedicated self-taught <span className="text-primary-400 font-semibold">Java Developer</span> with a strong focus on building high-performance applications. My expertise lies in architecting robust backends using <span className="text-primary-400">Spring Boot</span> and ensuring seamless data management with <span className="text-secondary-400">MySQL</span>.
                            </p>
                            
                            <p className="relative">
                                <span className="absolute -left-8 text-primary-500 font-bold opacity-50">&gt;</span>
                                Beyond the server, I enjoy crafting dynamic user interfaces with <span className="text-primary-400 font-semibold">ReactJS</span>, bridging the gap between complex logic and user experience. I advocate for clean code, comprehensive testing, and efficient build processes using tools like <span className="text-primary-400">Maven</span> and <span className="text-secondary-400">Postman</span>.
                            </p>
                            
                            <p className="relative">
                                <span className="absolute -left-8 text-primary-500 font-bold opacity-50">&gt;</span>
                                I am constantly exploring new technologies to stay ahead in the rapidly evolving tech landscape, currently diving deep into <span className="text-primary-400 font-semibold">AI integration</span> and <span className="text-primary-400">cloud-native solutions</span>.
                            </p>
                            
                            {/* Blinking Cursor at end */}
                            <div className="inline-block w-3 h-6 bg-primary-500/60 animate-cursor-blink ml-1 align-middle"></div>
                        </div>
                        
                        {/* Bottom Status Bar */}
                        <div className="mt-auto bg-slate-900/20 border-t border-slate-800/50 px-4 py-2 text-[10px] text-slate-600 flex justify-between">
                            <span>Ln 1, Col 1</span>
                            <span>UTF-8 • MARKDOWN</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default About;