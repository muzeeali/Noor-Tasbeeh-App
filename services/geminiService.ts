import { GoogleGenAI, Type } from "@google/genai";
import { Dhikr } from '../types';

// NOTE: In a real production app, ensure this key is guarded.
// For this generated app, we assume process.env.API_KEY is available.
const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

const MODEL_NAME = 'gemini-3-flash-preview';

export const getDhikrInsight = async (dhikr: Dhikr): Promise<string> => {
  if (!API_KEY) return "Please configure your API Key to use AI features.";

  try {
    const prompt = `Provide a short, spiritually uplifting paragraph (max 60 words) about the benefits and meaning of this Dhikr: 
    "${dhikr.transliteration}" (${dhikr.translation}). 
    Focus on the reward or spiritual peace it brings in Islam.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "No insight available at the moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to fetch insights currently. Please try again later.";
  }
};

export const getDhikrSuggestion = async (mood: string, existingDhikrs: Dhikr[]): Promise<Dhikr[]> => {
  if (!API_KEY) throw new Error("API Key missing");

  try {
    const prompt = `The user is feeling "${mood}". Suggest 3 Dhikrs from the list below that would be most beneficial for this state of mind according to Islamic tradition.
    
    Available Dhikrs:
    ${JSON.stringify(existingDhikrs.map(d => ({ id: d.id, name: d.transliteration, meaning: d.translation })))}

    Return ONLY a JSON array of the IDs of the selected Dhikrs.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const suggestedIds = JSON.parse(response.text || "[]");
    return existingDhikrs.filter(d => suggestedIds.includes(d.id));
  } catch (error) {
    console.error("Gemini Suggestion Error:", error);
    return [];
  }
};