
import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-sm mb-4">Portfolio Showcase</h2>
            <h3 className="text-4xl font-extrabold text-white">Selected Works</h3>
          </div>
          <div className="mt-6 md:mt-0">
            <a href="https://github.com/anil-acharya" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
              View all on GitHub <ExternalLink size={16} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="group glass-card rounded-3xl overflow-hidden hover:border-indigo-500/30 transition-all duration-500">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
              </div>
              
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest bg-slate-800 text-indigo-400 rounded-md border border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-sm text-slate-400 mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center gap-4">
                  <button className="text-white hover:text-indigo-400 p-2 bg-slate-900 rounded-full transition-colors">
                    <Github size={20} />
                  </button>
                  <button className="text-white hover:text-indigo-400 p-2 bg-slate-900 rounded-full transition-colors">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
