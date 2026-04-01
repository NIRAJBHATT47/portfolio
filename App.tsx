
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SayingsCarousel from './components/SayingsCarousel';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import EducationSection from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <SayingsCarousel />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <EducationSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
