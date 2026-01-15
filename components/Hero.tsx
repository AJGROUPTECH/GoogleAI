import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-28 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-secondary font-sans font-bold tracking-widest uppercase mb-4 text-sm">
            Web Developer Portfolio
          </h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary mb-6 leading-tight">
            Amirkulov Javlonbek
          </h1>
          <p className="text-xl md:text-2xl text-dark/80 font-serif italic mb-8">
            Junior Developer &amp; AI Enthusiast
          </p>
          <p className="text-base md:text-lg text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto font-sans">
            Men zamonaviy texnologiyalar va Sun'iy Intellekt (AI) yordamida sifatli veb-ilovalarni yaratuvchi dasturchiman. 
            Doimiy rivojlanish va yangiliklarni o'rganish — mening asosiy maqsadim.
          </p>
          
          <div className="flex justify-center space-x-4 mb-12">
            <a href="#contact" className="px-8 py-3 bg-primary text-white font-sans font-bold rounded shadow-lg hover:bg-dark transition-colors flex items-center">
              Bog'lanish <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a href="#projects" className="px-8 py-3 border-2 border-primary text-primary font-sans font-bold rounded hover:bg-primary hover:text-white transition-colors">
              Loyihalar
            </a>
          </div>

          <div className="flex justify-center space-x-6 text-primary">
            <a href="mailto:amirqulovjavlon@gmail.com" className="hover:text-secondary hover:scale-110 transition-transform">
              <Mail size={28} />
            </a>
            <a href="https://github.com/AJGROUPTECH" target="_blank" rel="noopener noreferrer" className="hover:text-secondary hover:scale-110 transition-transform">
              <Github size={28} />
            </a>
            <a href="https://www.linkedin.com/in/javlonfrontend/" target="_blank" rel="noopener noreferrer" className="hover:text-secondary hover:scale-110 transition-transform">
              <Linkedin size={28} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;