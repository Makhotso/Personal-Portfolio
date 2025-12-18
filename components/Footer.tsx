import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-900 bg-black/50 backdrop-blur-sm relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-500 text-sm font-mono tracking-tight">
          &copy; {new Date().getFullYear()} Thato Mphahlele. All rights reserved. Built with React, Tailwind & Gemini.
        </p>
      </div>
    </footer>
  );
};

export default Footer;