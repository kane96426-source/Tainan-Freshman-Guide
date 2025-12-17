import { GoogleGenAI } from "@google/genai";
import { Review } from "../types";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const summarizeReviews = async (restaurantName: string, reviews: Review[]): Promise<string> => {
  if (!reviews || reviews.length === 0) {
    return "No reviews to summarize yet.";
  }

  const reviewsText = reviews.map(r => `- ${r.rating} stars: ${r.comment}`).join('\n');
  const prompt = `
    You are a helpful food critic assistant. 
    Summarize the following reviews for the restaurant "${restaurantName}".
    Highlight the general consensus, pros, and cons. Keep it under 100 words.
    
    Reviews:
    ${reviewsText}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Could not generate summary.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to contact AI service at this time.";
  }
};
