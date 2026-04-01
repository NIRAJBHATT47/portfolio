
import React from 'react';
import { Linkedin, Github, FileDown, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 z-10">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-6 animate-fade-in">
            Available for Opportunities
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Hi, I'm <span className="text-gradient">Niraj Bhatt</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-medium text-slate-300 mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Web Developer & Computer Engineering Student
          </h2>

          <p className="max-w-2xl text-lg text-slate-400 mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: '0.3s' }}>
            A passionate and motivated Computer Engineering student eager to apply academic knowledge
            and technical skills in real-world web development projects. Enthusiastic about
            learning new technologies and contributing to innovative solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <a
              href="https://linkedin.com/in/anil-acharya-0898a420b"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-600/20"
            >
              <Linkedin size={20} />
              View LinkedIn
            </a>
            <a
              href="https://github.com/anil-acharya"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all hover:scale-105 active:scale-95"
            >
              <Github size={20} />
              View GitHub
            </a>
            <button
              className="flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-slate-700 hover:border-slate-500 text-white font-bold rounded-xl transition-all"
            >
              <FileDown size={20} />
              Download CV
            </button>
          </div>

          <div className="mt-16 flex items-center gap-8 text-slate-500 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">1+</span>
              <span className="text-xs uppercase tracking-widest">Year Exp.</span>
            </div>
            <div className="w-px h-8 bg-slate-800"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">10+</span>
              <span className="text-xs uppercase tracking-widest">Projects</span>
            </div>
            <div className="w-px h-8 bg-slate-800"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">MERN</span>
              <span className="text-xs uppercase tracking-widest">Learner</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
