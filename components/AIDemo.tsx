import React, { useState } from 'react';
import { generateAiDemoResponse } from '../services/geminiService';
import { Sparkles, Send, Loader2 } from 'lucide-react';

const AIDemo: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setResponse('');
    
    try {
      const result = await generateAiDemoResponse(prompt);
      setResponse(result);
    } catch (error) {
      setResponse("Xatolik yuz berdi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-demo" className="py-20 bg-primary relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
         <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
         <div className="absolute top-1/2 right-0 w-64 h-64 bg-secondary rounded-full mix-blend-overlay filter blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 text-white">
          <div className="flex justify-center mb-4">
            <Sparkles className="w-12 h-12 text-secondary animate-pulse" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">AI Demo Laboratoriyasi</h2>
          <p className="text-blue-100 font-sans text-lg">
            "AI bilan ishlash qobiliyatimni sinab ko'ring. Savol bering yoki vazifa buyuring."
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-2xl overflow-hidden p-6 md:p-8">
          <div className="mb-6">
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2 font-sans">
              AI uchun so'rov (Prompt):
            </label>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Masalan: React nima uchun ommabop?"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="bg-secondary hover:bg-dark text-white px-6 py-3 rounded-lg font-bold transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
              </button>
            </form>
          </div>

          <div className="bg-light rounded-lg border border-gray-200 min-h-[150px] p-6 relative">
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
               Javob (Gemini API):
             </h3>
             {isLoading ? (
               <div className="flex items-center justify-center h-20 text-secondary">
                 <Loader2 className="animate-spin mr-2" /> O'ylanmoqda...
               </div>
             ) : response ? (
               <p className="text-dark font-sans leading-relaxed whitespace-pre-wrap">
                 {response}
               </p>
             ) : (
               <p className="text-gray-400 italic text-center text-sm mt-8">
                 Javob olish uchun yuqorida savol yozing...
               </p>
             )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDemo;