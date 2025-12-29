
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartProductivityTip = async (objectives: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Basado en estas tareas: ${objectives.join(', ')}, dame un consejo de productividad corto y motivador en español, de máximo 10 palabras.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text?.trim() || "Enfócate en terminar tu reporte de alta prioridad hoy.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Prioriza tus tareas más importantes esta mañana.";
  }
};

export const getGrabovoiRecommendation = async (context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Contexto: ${context}. Recomienda un número de Grabovoi real que se ajuste a este contexto. Devuelve JSON con el código (números con espacios) y el propósito breve.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            code: { type: Type.STRING },
            purpose: { type: Type.STRING }
          },
          required: ["code", "purpose"]
        }
      }
    });
    return JSON.parse(response.text || '{"code": "5 2 0", "purpose": "Dinero Inesperado"}');
  } catch (error) {
    return { code: "7 4 1", purpose: "Soluciones Rápidas" };
  }
};
