
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { SAYINGS } from '../constants';

const SayingsCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev === SAYINGS.length - 1 ? 0 : prev + 1));
  }, []);

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? SAYINGS.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="sayings" className="py-20 bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-4">
        <div className="relative glass-card p-10 md:p-16 rounded-[2rem] overflow-hidden text-center group">
          <Quote className="absolute top-6 left-6 text-indigo-500/20 w-24 h-24 -z-10" />
          
          <div className="min-h-[120px] flex items-center justify-center">
            <p className="text-2xl md:text-3xl font-medium text-white italic leading-relaxed transition-all duration-700 ease-in-out">
              "{SAYINGS[current].text}"
            </p>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button 
              onClick={prev}
              className="p-3 rounded-full bg-slate-800 hover:bg-indigo-600 text-white transition-all shadow-lg"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-2">
              {SAYINGS.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-indigo-500' : 'w-2 bg-slate-700'}`}
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="p-3 rounded-full bg-slate-800 hover:bg-indigo-600 text-white transition-all shadow-lg"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SayingsCarousel;
