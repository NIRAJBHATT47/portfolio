
import React from 'react';
import { Brain, Cpu, Rocket, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl"></div>
              <img 
                src="https://picsum.photos/seed/anil-portrait/800/1000" 
                alt="Anil Acharya Profile" 
                className="relative rounded-3xl w-full max-w-md mx-auto shadow-2xl border border-slate-800"
              />
              <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-2xl animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
                    <Rocket className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-tighter">Current Status</p>
                    <p className="text-white font-bold">MERN Explorer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-sm mb-4">About Me</h2>
            <h3 className="text-4xl font-extrabold text-white mb-6 leading-tight">
              Driven Computer Engineering Student & Web Developer
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              I am a passionate and motivated Computer Engineering student at Kantipur Engineering College. 
              My journey in tech began with a curiosity for how web applications function, leading me 
              to pursue a career as a Web Developer. I specialize in the MERN stack and have a keen 
              interest in exploring AI tools to enhance modern development workflows.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Brain, title: 'AI Enthusiast', desc: 'Active user and developer with Google AI Studio.' },
                { icon: Cpu, title: 'Engineer', desc: 'Focus on clean architecture and efficient algorithms.' },
                { icon: Users, title: 'Collaborator', desc: 'Proven ability to work in team environments.' },
                { icon: Rocket, title: 'Fast Learner', desc: 'Always updating skills with latest industry trends.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl border border-slate-800 bg-slate-900/50">
                  <div className="flex-shrink-0">
                    <item.icon className="text-indigo-400" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
