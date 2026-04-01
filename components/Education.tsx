
import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_LIST } from '../constants';

const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-sm mb-4">Academic Background</h2>
          <h3 className="text-4xl font-extrabold text-white">Education Timeline</h3>
        </div>

        <div className="space-y-10">
          {EDUCATION_LIST.map((edu, idx) => (
            <div key={idx} className="flex gap-6 group">
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                  <GraduationCap size={28} />
                </div>
                {idx !== EDUCATION_LIST.length - 1 && (
                  <div className="w-px h-full bg-slate-800 mt-4"></div>
                )}
              </div>
              
              <div className="pb-10">
                <span className="text-sm font-bold text-indigo-400 uppercase tracking-widest">{edu.period}</span>
                <h4 className="text-2xl font-bold text-white mt-1 mb-2 group-hover:text-indigo-400 transition-colors">
                  {edu.degree}
                </h4>
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin size={16} />
                  <span className="font-medium">{edu.institution}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
