
import { GoogleGenAI } from "@google/genai";

// The API key must be obtained exclusively from the environment variable process.env.API_KEY.
// Assume this variable is pre-configured, valid, and accessible.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRecipeSuggestion = async (productName: string): Promise<string> => {
  try {
    const prompt = `
      You are a helpful cooking assistant.
      Provide a simple, delicious, and easy-to-follow recipe for "${productName}".
      The recipe should be suitable for a home cook.
      Format the response in Markdown with the following sections:
      - A catchy recipe title (e.g., ### Classic Chicken Curry)
      - A short, enticing description.
      - A list of ingredients with quantities.
      - Step-by-step instructions.
      - A pro-tip for the best results.
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    // Access the text directly from the response property
    return response.text || "No recipe generated.";
  } catch (error) {
    console.error("Error generating recipe with Gemini API:", error);
    return "Sorry, I couldn't come up with a recipe right now. Please try again later.";
  }
};
