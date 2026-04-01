
import React from 'react';
import * as LucideIcons from 'lucide-react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-sm mb-4">Technical Expertise</h2>
          <h3 className="text-4xl font-extrabold text-white mb-4">What I Bring to the Table</h3>
          <p className="text-slate-400 max-w-2xl mx-auto">
            From core languages to modern frameworks and AI tools, these are the technologies 
            I use to build digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {SKILLS.map((skill, idx) => {
            const IconComponent = (LucideIcons as any)[skill.icon];
            return (
              <div 
                key={idx} 
                className="group p-6 glass-card rounded-2xl hover:bg-indigo-600/10 transition-all duration-300 hover:scale-105 border-slate-800/50 hover:border-indigo-500/50 text-center flex flex-col items-center gap-4"
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-800 group-hover:bg-indigo-600 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors duration-300">
                  {IconComponent && <IconComponent size={28} />}
                </div>
                <h4 className="text-white font-semibold">{skill.name}</h4>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
