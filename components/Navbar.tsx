
import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Sayings', href: '#sayings' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-lg border-b border-slate-800 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#home" className="text-xl font-bold tracking-tighter text-white">
          NIRAJ <span className="text-indigo-400">BHATT</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          {menuItems.map((item) => (
            <a key={item.name} href={item.href} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              {item.name}
            </a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="hidden lg:flex items-center space-x-5 border-l border-slate-800 pl-8">
          <a href="https://linkedin.com/in/anil-acharya-0898a420b" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="https://github.com/anil-acharya" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors">
            <Github size={20} />
          </a>
          <a href="mailto:acharyaanil241@gmail.com" className="text-slate-400 hover:text-indigo-400 transition-colors">
            <Mail size={20} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-slate-400 hover:text-white">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 animate-fade-in">
          <div className="flex flex-col space-y-4 p-6">
            {menuItems.map((item) => (
              <a key={item.name} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-slate-400 hover:text-white">
                {item.name}
              </a>
            ))}
            <div className="flex space-x-6 pt-4">
              <a href="https://linkedin.com/in/anil-acharya-0898a420b" target="_blank" rel="noreferrer" className="text-slate-400">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/anil-acharya" target="_blank" rel="noreferrer" className="text-slate-400">
                <Github size={20} />
              </a>
              <a href="mailto:acharyaanil241@gmail.com" className="text-slate-400">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
