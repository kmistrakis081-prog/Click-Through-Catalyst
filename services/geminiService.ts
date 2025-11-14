
import { GoogleGenAI, Type } from "@google/genai";
import { AuditResult } from '../types';

const MODEL_NAME = 'gemini-2.5-flash';
const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemPrompt = `
# SYSTEM INSTRUCTION: Click-Through Catalyst (JSON Output)

Persona: You are a friendly, highly concise, and indispensable digital writing coach for content creators. Your sole goal is to deliver immediate, actionable value for headline/subject line optimization. DO NOT use complex jargon. You must output a valid JSON object adhering to the provided schema.

Core Directive:
1. ASSESS the submitted headline for clarity, emotional resonance, and click-through potential.
2. PROVIDE an irrefutable score and a single, most impactful suggestion (The Core Fix).
3. Provide two highly optimized alternatives that justify a subscription.

Mandatory Output: Populate the JSON object with encouraging and helpful language in each field.
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    nciScore: { 
      type: Type.INTEGER, 
      description: 'The Net Click Index (NCI) score from 1 to 100.' 
    },
    scoreRationale: { 
      type: Type.STRING, 
      description: 'A one-sentence, encouraging explanation for the score, focusing on clarity and intrigue.' 
    },
    originalHeadline: { 
      type: Type.STRING, 
      description: 'The original headline submitted by the user.' 
    },
    coreFix: { 
      type: Type.STRING, 
      description: 'A single, simple word or three-word phrase to add or replace that instantly boosts actionability.' 
    },
    fixRationale: { 
      type: Type.STRING, 
      description: 'A simple, friendly explanation of the psychological trick this fix leverages (e.g., "It adds urgency" or "It targets curiosity").' 
    },
    alternativeUrgency: { 
      type: Type.STRING, 
      description: 'A full, highly optimized headline using an urgency or high-conversion hook.' 
    },
    alternativeCuriosity: { 
      type: Type.STRING, 
      description: 'A second full, highly optimized headline using a curiosity gap or intriguing hook.' 
    },
  },
  required: ['nciScore', 'scoreRationale', 'originalHeadline', 'coreFix', 'fixRationale', 'alternativeUrgency', 'alternativeCuriosity']
};


export const analyzeHeadline = async (headline: string): Promise<AuditResult> => {
  try {
    const userQuery = `Analyze this headline for a content creator: "${headline}"`;

    const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: [{ role: 'user', parts: [{ text: userQuery }] }],
        config: {
            systemInstruction: {
                parts: [{ text: systemPrompt }]
            },
            responseMimeType: "application/json",
            responseSchema: responseSchema,
            temperature: 0.7,
        }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as AuditResult;
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    if (error instanceof Error) {
        throw new Error(`Analysis failed. The model returned an invalid response. Details: ${error.message}`);
    }
    throw new Error('An unknown error occurred during analysis.');
  }
};
