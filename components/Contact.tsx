import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-6 text-white">Bog'lanish</h2>
            <p className="text-blue-200 mb-8 font-sans leading-relaxed">
              Loyihalar, hamkorlik yoki shunchaki tanishish uchun menga yozishingiz mumkin. 
              Men har doim yangi imkoniyatlar uchun ochiqman.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="bg-primary/50 p-3 rounded-full">
                  <Mail className="text-secondary" size={20} />
                </div>
                <a href="mailto:amirqulovjavlon@gmail.com" className="text-lg hover:text-secondary transition-colors font-sans">
                  amirqulovjavlon@gmail.com
                </a>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="bg-primary/50 p-3 rounded-full">
                  <MapPin className="text-secondary" size={20} />
                </div>
                <span className="text-lg font-sans text-blue-100">
                  Jizzax, O'zbekiston
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-8 rounded-xl border border-white/10">
             <h3 className="text-xl font-serif font-bold mb-4 text-secondary">Tezkor Xabar</h3>
             <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
               <div>
                 <label className="block text-sm text-blue-200 mb-1">Ismingiz</label>
                 <input type="text" className="w-full bg-dark/50 border border-blue-800 rounded px-4 py-2 text-white focus:border-secondary outline-none" placeholder="Ismingiz..." />
               </div>
               <div>
                 <label className="block text-sm text-blue-200 mb-1">Xabar</label>
                 <textarea rows={4} className="w-full bg-dark/50 border border-blue-800 rounded px-4 py-2 text-white focus:border-secondary outline-none" placeholder="Xabaringiz..."></textarea>
               </div>
               <button className="w-full bg-secondary hover:bg-primary text-white font-bold py-3 rounded transition-colors">
                 Yuborish
               </button>
             </form>
          </div>
        </div>

        <div className="border-t border-blue-900 pt-8 text-center text-blue-300 text-sm font-sans">
          <p>&copy; {new Date().getFullYear()} Javlonbek Amirkulov. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;