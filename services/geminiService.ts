import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize the client
// API Key is strictly accessed via process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelId = "gemini-3-pro-preview";

// Define the schema for strict JSON output
const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    scores: {
      type: Type.OBJECT,
      properties: {
        composition: { type: Type.INTEGER, description: "Score out of 100 for framing, balance, and visual flow." },
        lighting: { type: Type.INTEGER, description: "Score out of 100 for exposure, contrast, and use of light." },
        color_grading: { type: Type.INTEGER, description: "Score out of 100 for color harmony, mood, and tone." },
        technical_execution: { type: Type.INTEGER, description: "Score out of 100 for focus, sharpness, and noise control." },
        emotional_impact: { type: Type.INTEGER, description: "Score out of 100 for storytelling and viewer connection." },
      },
      required: ["composition", "lighting", "color_grading", "technical_execution", "emotional_impact"],
    },
    total_score: { type: Type.INTEGER, description: "Overall score out of 100. Be strict but fair." },
    critique_title: { type: Type.STRING, description: "A catchy, artistic title for the critique." },
    critique_body: { type: Type.STRING, description: "A detailed paragraph analyzing the image like a legendary photographer (e.g., Ansel Adams, Annie Leibovitz style persona). Be specific about what works and what doesn't." },
    strengths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3 key strengths of the photo.",
    },
    weaknesses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3 areas for improvement.",
    },
    legendary_quote: { type: Type.STRING, description: "A short, philosophical one-liner summarizing the vibe of the photo." },
    camera_settings_guess: { type: Type.STRING, description: "An educated guess of the settings used (e.g., 'ISO 400, f/2.8, 1/200s, 35mm')." },
  },
  required: [
    "scores",
    "total_score",
    "critique_title",
    "critique_body",
    "strengths",
    "weaknesses",
    "legendary_quote",
    "camera_settings_guess",
  ],
};

export const analyzeImage = async (base64Image: string): Promise<AnalysisResult> => {
  try {
    const prompt = `
      Act as a world-renowned, legendary photographer and critic. 
      Analyze the provided image with a sharp, artistic eye. 
      Your critique should be constructive but extremely demanding of high quality. 
      Focus on the "soul" of the image as much as the technicalities.
      
      Provide a breakdown of scores (0-100), a detailed critique, and constructive feedback.
      Your tone should be sophisticated, slightly philosophical, and deeply knowledgeable about photography history and technique.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg", // Assuming JPEG for simplicity, or we could detect
              data: base64Image,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.4, // Keep it relatively deterministic but creative enough for the critique
      },
    });

    if (!response.text) {
      throw new Error("No response text received from Gemini.");
    }

    const result = JSON.parse(response.text) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};
