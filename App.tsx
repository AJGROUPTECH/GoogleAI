import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import AIDemo from './components/AIDemo';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-light scroll-smooth">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <AIDemo />
      </main>
      <Contact />
    </div>
  );
};

export default App;