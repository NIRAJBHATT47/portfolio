
import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2 tracking-tighter">NIRAJ BHATT</h2>
            <p className="text-slate-500 max-w-xs">
              Computer Engineering Student & Web Developer focused on building modern, responsive solutions.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="https://linkedin.com/in/anil-acharya-0898a420b" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/anil-acharya" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all">
              <Github size={20} />
            </a>
            <a href="mailto:acharyaanil241@gmail.com" className="w-12 h-12 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Niraj Bhatt. All rights reserved. Built with React & Tailwind.
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-indigo-400 hover:text-white transition-colors"
          >
            <span className="text-xs uppercase font-bold tracking-widest">Back to top</span>
            <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:bg-indigo-600 group-hover:border-indigo-600 transition-all">
              <ArrowUp size={18} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
