import { GoogleGenAI, Type, Modality } from "@google/genai";
import { GeneratedOutfit } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const outfitSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A catchy and descriptive title for the outfit."
    },
    mainImagePrompt: {
      type: Type.STRING,
      description: "ZERO TOLERANCE POLICY FOR CROPPING. This is a non-negotiable, absolute requirement. The generated prompt MUST result in a full-body, head-to-toe photograph showing the entire model from the top of their head to the soles of their shoes. The model's face must be visible and their feet must be on the ground.\n\n**FAILURE CONDITION:** Any prompt that results in a portrait, a waist-up shot, a chest-up shot, or a cropped image is an IMMEDIATE FAILURE.\n\n**MANDATORY PROMPT STRUCTURE:**\n1. **START:** The prompt MUST begin with the exact phrase: 'Ultra-realistic, full-body fashion photograph of a standing Indian model...'. Do not alter this phrase.\n2. **ACTION/POSE:** Describe the model's pose in a way that reinforces the full-body requirement, e.g., '...confidently standing on a bustling street in Mumbai.' or '...casually leaning against a wall in a Jaipur courtyard.'\n3. **OUTFIT:** Briefly describe the key clothing items.\n4. **SCENE & LIGHTING:** Describe the background and the lighting.\n5. **CAMERA:** Specify camera details, e.g., '...shot on a 85mm lens, f/1.8, cinematic lighting.'\n\n**EXAMPLE OF A PERFECT PROMPT:** 'Ultra-realistic, full-body fashion photograph of a standing Indian model confidently standing on a bustling street in Mumbai. He is wearing a minimalist white linen shirt and navy blue chinos. The scene is bathed in the warm, golden hour light. Shot on a 85mm lens, f/1.8, cinematic lighting, capturing his complete look from head to his sneakers on the pavement.'\n\n**FINAL CHECK:** Before outputting the prompt, verify it against the ZERO TOLERANCE POLICY. Does it guarantee a full-body shot? Yes or no? Only output if the answer is yes."
    },
    justification: {
      type: Type.STRING,
      description: "A brief explanation of why this outfit is a good choice based on the user's preferences."
    },
    items: {
      type: Type.ARRAY,
      description: "A list of individual items that make up the outfit.",
      items: {
        type: Type.OBJECT,
        properties: {
          itemName: {
            type: Type.STRING,
            description: "The name of the clothing item (e.g., 'White Cotton T-Shirt')."
          },
          searchTerm: {
            type: Type.STRING,
            description: "A generic search term for e-commerce websites like Amazon.in, Flipkart, or Meesho for this item (e.g., 'white cotton t-shirt for men')."
          }
        },
        required: ["itemName", "searchTerm"]
      }
    }
  },
  required: ["title", "mainImagePrompt", "justification", "items"]
};

const suggestionsSchema = {
    type: Type.ARRAY,
    items: outfitSchema
};


/**
 * Generates 3 outfit text details using Gemini.
 */
export const generateOutfitSuggestions = async (
    gender: string,
    ageGroup: string,
    occasion: string,
    vibe: string,
    budget: string,
    weather?: string
): Promise<GeneratedOutfit[]> => {
    const model = 'gemini-2.5-pro';

    const prompt = `
        You are an elite Indian fashion stylist, an expert in blending traditional Indian aesthetics with modern global trends. Your primary audience is users in India.
        Generate 3 distinct and complete outfit recommendations tailored for an Indian user based on the following preferences. Ensure the outfits are stylistically different.
        - Gender: ${gender}
        - Age Group: ${ageGroup}
        - Occasion: ${occasion}
        - Vibe/Style: ${vibe}
        - Budget: ${budget}
        ${weather ? `- Current Weather: ${weather}` : ''}

        **Crucial Interpretation Guide:**
        - For 'Casual Day Out', prioritize modern, practical outfits (e.g., jeans, chinos, t-shirts, casual shirts, sneakers). Avoid overly formal or traditional attire like heavy kurtas unless the 'vibe' is explicitly 'Bohemian' or 'Festive'. A modern, short linen kurta with jeans is acceptable only if the overall look remains highly casual and trendy.
        - For 'Festive Celebration' or 'Wedding Guest', you can incorporate elegant traditional or fusion wear.

        For each outfit:
        1.  **Title & Justification:** Provide a catchy title and a justification explaining why the outfit is perfect for the user's needs, keeping the Indian context (climate, culture) in mind.
        2.  **Items List:** List individual items with generic, effective e-commerce search terms for Indian platforms like Amazon.in, Flipkart, and Meesho.
        3.  **Image Prompt:** Create a hyper-realistic, magazine-quality image prompt as defined in the schema. This prompt is critical and must result in a full-body photograph.

        Finally, critically review your 3 suggestions. Are they truly distinct? Is each one a perfect, practical match for the user's request and the modern Indian context?
        Format your entire response as a single JSON object that strictly adheres to the provided schema, containing an array of 3 outfit objects.
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: suggestionsSchema,
                temperature: 1.0,
            },
        });

        const text = response.text;
        const generatedOutfits = JSON.parse(text) as GeneratedOutfit[];
        return generatedOutfits;

    } catch (error) {
        console.error("Error generating outfit suggestions:", error);
        throw new Error("Failed to generate outfit recommendations. The AI may be experiencing high demand. Please try again in a moment.");
    }
};

/**
 * Generates an image for the outfit using Gemini Flash Image.
 */
export const generateOutfitImage = async (prompt: string): Promise<string> => {
    try {
       const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                // Fix: Use Modality.IMAGE enum for responseModalities as per SDK guidelines.
                responseModalities: [Modality.IMAGE],
            },
        });

        const part = response.candidates?.[0]?.content?.parts?.[0];
        if (part?.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        } else {
             throw new Error("No image data received from the API.");
        }
    } catch (error) {
        console.error("Error generating outfit image:", error);
        throw new Error("Failed to generate outfit image. Please try again.");
    }
};