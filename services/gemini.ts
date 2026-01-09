
import { GoogleGenAI, Type } from "@google/genai";
// Import StudyPlan type from types.ts
import { StudyPlan } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  // Tutor General y Programación (Usa Pro para máxima calidad)
  async chat(history: { role: 'user' | 'model', parts: { text: string }[] }[], message: string, isCodeContext: boolean = false) {
    const ai = getAI();
    const systemPrompt = isCodeContext 
      ? "Eres Water Code, un ingeniero de software senior y mentor de programación. Ayudas a estudiantes a entender algoritmos, depurar código y aprender buenas prácticas. Siempre formatea el código en bloques Markdown. Responde en Español."
      : "Eres Water AI, un tutor de élite. Tu conocimiento abarca ciencias, artes, matemáticas y humanidades. Explica de forma clara, usa ejemplos del mundo real y fomenta la curiosidad. Responde en Español.";

    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });
    
    const result = await chat.sendMessage({ message });
    return result.text;
  },

  // Solver de Tareas por Imagen (Visión)
  async solveWithImage(imageB64: string, question?: string) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: imageB64, mimeType: 'image/jpeg' } },
          { text: question || "Analiza esta imagen educativa. Si es un problema matemático, resuélvelo paso a paso. Si es un diagrama, explícalo. Si es texto, resúmelo. Responde en Español de forma didáctica." }
        ]
      }
    });
    return response.text;
  },

  // Generador de Flashcards (JSON)
  async generateFlashcards(topic: string) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Genera 5 tarjetas de estudio (flashcards) para el tema: "${topic}".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              answer: { type: Type.STRING }
            },
            required: ["question", "answer"]
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  },

  async summarize(text: string) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Actúa como un experto en pedagogía. Resume el siguiente texto de forma que sea fácil de memorizar, usando listas y negritas para conceptos clave:\n\n${text}`,
    });
    return response.text;
  },

  async generateImage(prompt: string) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: { parts: [{ text: `High-quality educational illustration: ${prompt}. Clean, cinematic, 4k, professional scientific style.` }] },
      config: { imageConfig: { aspectRatio: "16:9", imageSize: "1K" } }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    throw new Error("No image generated");
  },

  // Added missing createStudyPlan method with JSON output configuration
  async createStudyPlan(subject: string, level: string, days: number): Promise<StudyPlan> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Crea un plan de estudio estructurado para la materia "${subject}" de nivel "${level}" para un periodo de ${days} días.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topics: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Temas clave a cubrir en el plan.'
            },
            schedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING, description: 'Ejemplo: Día 1' },
                  goal: { type: Type.STRING, description: 'Objetivo de estudio específico.' }
                },
                required: ["day", "goal"]
              },
              description: 'Cronograma detallado por días.'
            }
          },
          required: ["topics", "schedule"]
        }
      }
    });
    return JSON.parse(response.text || '{"topics":[], "schedule":[]}');
  }
};