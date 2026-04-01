
import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-900/10">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-sm mb-4">Career Journey</h2>
          <h3 className="text-4xl font-extrabold text-white">Professional Experience</h3>
        </div>

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="relative pl-8 md:pl-0">
              {/* Timeline marker */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-800 md:left-1/2"></div>
              
              <div className="flex flex-col md:flex-row md:items-start group">
                {/* Desktop Left Side */}
                <div className="hidden md:block w-1/2 pr-12 text-right pt-2">
                   <div className="inline-flex items-center gap-2 text-indigo-400 font-bold mb-2">
                    <Calendar size={16} />
                    {exp.period}
                  </div>
                  <h4 className="text-2xl font-bold text-white">{exp.company}</h4>
                </div>

                {/* Marker */}
                <div className="absolute left-[-5px] md:left-1/2 md:translate-x-[-50%] top-2 w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)]"></div>

                {/* Card Content */}
                <div className="md:w-1/2 md:pl-12">
                  <div className="glass-card p-8 rounded-[2rem] border-slate-800 transition-all hover:border-indigo-500/30">
                    <div className="md:hidden inline-flex items-center gap-2 text-indigo-400 font-bold mb-4">
                      <Calendar size={16} />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 bg-indigo-600/10 rounded-xl text-indigo-400">
                        <Briefcase size={20} />
                      </div>
                      <h5 className="text-xl font-bold text-white">{exp.role}</h5>
                    </div>
                    <ul className="space-y-3">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0"></span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
