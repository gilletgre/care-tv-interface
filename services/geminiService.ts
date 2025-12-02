import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateWarmMessage = async (relation: string, context: string): Promise<string> => {
  if (!apiKey) {
    return "Bonjour ! Je pense fort à toi. Gros bisous.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, very warm, and encouraging message in French to a ${relation} who is currently in a care facility. 
      Context: ${context}. 
      Keep it under 30 words. No hashtags. Pure text.`,
    });
    
    return response.text || "Je pense à toi !";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Gros bisous de toute la famille !";
  }
};
