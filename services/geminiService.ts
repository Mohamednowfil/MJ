import { GoogleGenAI } from "@google/genai";
import { SERVICES } from "../constants";

export const generateChatResponse = async (userMessage: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "I'm sorry, I'm currently offline (API Key missing). Please contact us directly via the form.";
    }

    const ai = new GoogleGenAI({ apiKey });

    // Prepare context based on the company's services
    const servicesContext = SERVICES.map(s => `${s.title}: ${s.shortDescription}`).join('\n');
    
    const systemInstruction = `You are a helpful and professional AI assistant for "MJ Global Together", a Human Resources and IT Training Firm.
    
    Company Mission: Human resources for job placement and advanced corporate IT training.
    
    Available Services:
    ${servicesContext}
    
    Your tone should be: Professional, warm, encouraging, and helpful.
    Answer questions briefly (under 100 words).
    If a user asks to apply or contact, direct them to the "Contact Us" section below.
    Do NOT mention "Education Consultancy" or "Student Visas". We are now focused on IT Coaching.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I apologize, I couldn't generate a response at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server. Please try again later.";
  }
};