import React from 'react';
import { ExternalLink, Bot, Github } from 'lucide-react';
import { Project } from '../types';

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Lathe Project",
      description: "Frontend texnologiyalaridan foydalanilgan maxsus ishlanma. Kod arxitekturasi va zamonaviy yechimlar.",
      tags: ["Development", "Source Code", "Utility"],
      imageUrl: "https://picsum.photos/800/600?random=10",
      demoUrl: "https://github.com/AJGROUPTECH/lathe",
      isAiPowered: false,
    },
    {
      id: 2,
      title: "Personal Portfolio",
      description: "O'zbek tilidagi shaxsiy portfolio veb-sayti. React va Tailwind CSS yordamida yaratilgan zamonaviy dizayn.",
      tags: ["React", "Tailwind", "Portfolio"],
      imageUrl: "https://picsum.photos/800/600?random=2",
      demoUrl: "https://github.com/AJGROUPTECH/Portfoliowebsite",
      isAiPowered: false,
    },
    {
      id: 3,
      title: "AI Chat Integration",
      description: "Ushbu saytga integratsiya qilingan sun'iy intellekt yordamchisi (Gemini API).",
      tags: ["Gemini API", "React", "AI"],
      imageUrl: "https://picsum.photos/800/600?random=1",
      demoUrl: "#ai-demo",
      isAiPowered: true,
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Shaxsiy Loyihalar</h2>
          <div className="h-1 w-20 bg-secondary mx-auto"></div>
          <p className="mt-4 text-gray-600 font-sans">
            GitHub dagi ochiq kodli loyihalar va amaliy ishlanmalar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col">
              <div className="relative overflow-hidden h-48">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                {project.isAiPowered && (
                  <div className="absolute top-4 right-4 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full flex items-center shadow-md">
                    <Bot size={14} className="mr-1" /> AI Powered
                  </div>
                )}
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-serif font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 font-sans line-clamp-3 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="bg-light text-primary text-xs px-2 py-1 rounded border border-blue-100">
                      #{tag}
                    </span>
                  ))}
                </div>
                <a 
                  href={project.demoUrl} 
                  target={project.demoUrl?.startsWith('#') ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="w-full py-2 border border-primary text-primary hover:bg-primary hover:text-white rounded transition-colors font-medium text-sm flex items-center justify-center"
                >
                  {project.demoUrl?.includes('github') ? (
                    <>Kodini ko'rish <Github size={16} className="ml-2" /></>
                  ) : (
                    <>Ko'rish <ExternalLink size={16} className="ml-2" /></>
                  )}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;