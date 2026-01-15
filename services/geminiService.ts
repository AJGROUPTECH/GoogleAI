import { GoogleGenAI } from "@google/genai";

// Initialize the API client
// Note: process.env.API_KEY is injected by the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAiDemoResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful AI assistant integrated into Javlonbek Amirkulov's portfolio website. You demonstrate his ability to integrate AI into web applications. Keep answers concise, professional, and helpful.",
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster demo response
      },
    });

    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Xatolik yuz berdi. Iltimos keyinroq urinib ko'ring.";
  }
};