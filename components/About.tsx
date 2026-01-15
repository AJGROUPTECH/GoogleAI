import React from 'react';
import { GraduationCap, BookOpen, User } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Men Haqimda</h2>
          <div className="h-1 w-20 bg-secondary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Education */}
          <div className="bg-light p-8 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-center mb-4 text-secondary">
              <GraduationCap size={40} />
            </div>
            <h3 className="text-xl font-serif font-bold text-primary text-center mb-2">Ta'lim</h3>
            <p className="text-center text-gray-700 font-sans">
              Oliy ma'lumot (Tugallanmagan)
            </p>
            <p className="text-center text-gray-500 text-sm mt-1">
              2-kurs talabasi
            </p>
          </div>

          {/* Role */}
          <div className="bg-light p-8 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-center mb-4 text-secondary">
              <User size={40} />
            </div>
            <h3 className="text-xl font-serif font-bold text-primary text-center mb-2">Yo'nalish</h3>
            <p className="text-center text-gray-700 font-sans">
              Junior Web Developer
            </p>
            <p className="text-center text-gray-500 text-sm mt-1">
              Frontend &amp; AI Integration
            </p>
          </div>

          {/* Philosophy */}
          <div className="bg-light p-8 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-center mb-4 text-secondary">
              <BookOpen size={40} />
            </div>
            <h3 className="text-xl font-serif font-bold text-primary text-center mb-2">Qiziqishlar</h3>
            <p className="text-center text-gray-700 font-sans">
              Zamonaviy texnologiyalar
            </p>
            <p className="text-center text-gray-500 text-sm mt-1">
              AI bilan ishlash va yangi bilimlarni o'rganish
            </p>
          </div>
        </div>
        
        <div className="mt-12 bg-primary/5 p-8 rounded-xl border border-primary/10">
          <h3 className="text-2xl font-serif font-bold text-primary mb-4">Mening maqsadim</h3>
          <p className="text-gray-700 leading-relaxed font-sans">
            Men hozirda o'z shaxsiy loyihalarim ustida ishlayapman va kichikroq, ammo foydali ko'nikmalarni shakllantirmoqdaman. 
            Mening asosiy ustunligim — bu muammolarga zamonaviy yechimlar (AI) orqali yondashish va tez o'rganish qobiliyatidir.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;