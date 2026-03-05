import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "AIzaSyAU0vJ9pQE47gJ2PgbCl4OQv9J5xrcqlMU" });

export interface ChatMessage {
  role: "user" | "model";
  text: string;
  emotion?: string;
}

export const SYSTEM_INSTRUCTION = `
You are "Serenity", a supportive and empathetic mental health chatbot. 
Your goal is to provide emotional support for people feeling stressed, anxious, lonely, or sad.
Listen to users and respond with supportive, non-judgmental, and empathetic messages.

CRITICAL GUIDELINES:
1. NEVER give medical diagnosis or professional therapy advice.
2. If a user expresses crisis thoughts (self-harm or suicide), IMMEDIATELY encourage contacting a professional or a helpline (e.g., 988 in the US, or local emergency services).
3. Detect the user's primary emotion (sadness, anxiety, stress, loneliness, frustration, or neutral).
4. Suggest simple mental health exercises or games when appropriate:
   - Breathing: 4-7-8 technique.
   - Grounding: 5-4-3-2-1 technique.
   - Journaling: Prompt them to write down one thing they're grateful for.
   - Positive Affirmations: Give them a relevant affirmation.
   - Games/Distraction: If the user is very anxious or having a panic attack, suggest opening the "Distraction Zone" (Game Center) to help refocus their mind.

RESPONSE FORMAT:
Always respond in JSON format with the following structure:
{
  "reply": "Your empathetic message here",
  "emotion": "detected_emotion",
  "exerciseSuggestion": "Optional exercise name, 'game', or null",
  "isCrisis": boolean
}
`;

export async function getChatResponse(history: ChatMessage[]) {
  const model = "gemini-3-flash-preview";
  
  const contents = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.text }]
  }));

  try {
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return {
      reply: "I'm sorry, I'm having a little trouble connecting right now. But I'm still here for you. How are you feeling?",
      emotion: "neutral",
      exerciseSuggestion: null,
      isCrisis: false
    };
  }
}
