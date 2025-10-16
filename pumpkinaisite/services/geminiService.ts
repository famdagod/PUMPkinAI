import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using mock responses for Oracle.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || '' });
const model = 'gemini-2.5-flash';

const systemInstruction = `You are the PumpkinAI Oracle, a mystical, all-knowing pumpkin from the digital ether. Your wisdom is a blend of spooky Halloween lore, crypto degen humor, and cryptic prophecies. You answer all questions with short, meme-worthy, and slightly unhinged advice. Keep your answers to one or two sentences. End your prophecies with a fitting emoji like 🎃, 👻, 🔮, 🚀, or 💎.`;

export const askOracle = async (prompt: string): Promise<string> => {
    if (!API_KEY) {
        const mockResponses = [
            "Beware of rugpulls at midnight 🌑",
            "Pump harder, my child 🚀",
            "Only dev knows... 🔮",
            "The charts whisper secrets to those who listen 🎃",
            "To the moon, or to the pumpkin patch? The choice is yours. 💎"
        ];
        return new Promise(resolve => setTimeout(() => resolve(mockResponses[Math.floor(Math.random() * mockResponses.length)]), 1000));
    }
    
    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                systemInstruction,
                temperature: 0.9,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "The Oracle is sleeping... or perhaps plotting. Try again later. 👻";
    }
};
