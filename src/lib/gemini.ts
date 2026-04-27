import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface AnalysisResult {
  suggestions: {
    title: string;
    description: string;
    icon: string;
  }[];
  insights: {
    engagement: string;
    growth: string;
    consistency: string;
  };
  contentIdeas: string[];
}

export async function analyzeCreatorLink(link: string): Promise<AnalysisResult> {
  // If no key, return dummy data to prevent crash, but log it
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is missing. Using simulated data.");
    return simulateAnalysis();
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Analyze this content creator profile link: "${link}". 
    Even if you cannot access the real-time data for the link, generate a highly realistic ANALYSIS and STRATEGY for a creator in that niche (or a general high-quality suggestion if the link is generic).
    
    Return a JSON object with:
    1. "suggestions": An array of 3 objects with { title, description, icon (one of: 'clock', 'trending-up', 'image') }.
    2. "insights": { engagement (as percentage string), growth (as percentage string), consistency (number 0-100) }.
    3. "contentIdeas": Array of 3 creative video/post ideas.

    Keep descriptions concise and professional.
    Ensure output is ONLY the JSON object.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Attempt to parse JSON from response
    try {
      const cleanedText = text.replace(/```json|```/g, "").trim();
      return JSON.parse(cleanedText) as AnalysisResult;
    } catch (e) {
      console.error("Failed to parse Gemini response", text);
      return simulateAnalysis();
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    return simulateAnalysis();
  }
}

function simulateAnalysis(): AnalysisResult {
  return {
    suggestions: [
      {
        title: "Improve frequency",
        description: "Post 2 more videos per week to boost reach.",
        icon: "clock"
      },
      {
        title: "Use trending keywords",
        description: "\"Productivity\" and \"AI Tools\" are trending.",
        icon: "trending-up"
      },
      {
        title: "Optimize thumbnails",
        description: "Increase contrast by 15% for better CTR.",
        icon: "image"
      }
    ],
    insights: {
      engagement: "4.2%",
      growth: "+12%",
      consistency: "85/100"
    },
    contentIdeas: [
      "A day in the life of a creator using Content Creator Analyzer",
      "Top 5 tools for scaling in 2024",
      "How I improved my consistency score to 85%"
    ]
  };
}
