import React from 'react';
import { Cpu, Layout, Code, Database, Terminal, Sparkles, GitBranch, Settings, Users } from 'lucide-react';

const Skills: React.FC = () => {
  const mainSkills = [
    { name: "React & TypeScript", level: "Junior", icon: <Code className="w-6 h-6" /> },
    { name: "Tailwind CSS", level: "Intermediate", icon: <Layout className="w-6 h-6" /> },
    { name: "AI Integration", level: "Beginner", icon: <Sparkles className="w-6 h-6" /> },
    { name: "JavaScript (ES6+)", level: "Junior", icon: <Terminal className="w-6 h-6" /> },
    { name: "REST APIs", level: "Junior", icon: <Database className="w-6 h-6" /> },
    { name: "Modern Tech", level: "Learner", icon: <Cpu className="w-6 h-6" /> },
  ];

  const subSkills = [
    { name: "Git & GitHub", icon: <GitBranch className="w-5 h-5" /> },
    { name: "VS Code", icon: <Settings className="w-5 h-5" /> },
    { name: "Responsive Design", icon: <Layout className="w-5 h-5" /> },
    { name: "Problem Solving", icon: <Sparkles className="w-5 h-5" /> },
    { name: "Team Work", icon: <Users className="w-5 h-5" /> },
  ];

  return (
    <section id="skills" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Ko'nikmalar</h2>
          <div className="h-1 w-20 bg-secondary mx-auto"></div>
          <p className="mt-4 text-gray-600 font-sans">
            Asosiy texnologiyalar va qo'shimcha bilimlar
          </p>
        </div>

        {/* Main Skills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mainSkills.map((skill, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:border-secondary transition-colors group">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-light rounded-full text-secondary group-hover:text-primary group-hover:bg-blue-50 transition-colors">
                  {skill.icon}
                </div>
                <div>
                  <h3 className="font-serif font-bold text-primary text-lg">{skill.name}</h3>
                  <span className="text-xs font-sans text-secondary uppercase tracking-wider">{skill.level}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sub Skills / Kichikroq ko'nikmalar */}
        <div>
          <h3 className="text-xl font-serif font-bold text-primary mb-6 text-center">Boshqa vositalar va ko'nikmalar</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {subSkills.map((skill, index) => (
              <div key={index} className="bg-white px-5 py-3 rounded-full border border-gray-200 text-gray-700 flex items-center space-x-2 hover:bg-primary hover:text-white transition-colors shadow-sm cursor-default">
                {skill.icon}
                <span className="font-sans font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;