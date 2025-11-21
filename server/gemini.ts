import { GoogleGenerativeAI } from "@google/generative-ai";

// Using Gemini integration blueprint
// The newest Gemini model is "gemini-2.5-flash" - do not change unless explicitly requested
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn(
    "⚠️  WARNING: GEMINI_API_KEY is not set. Please add your Gemini API key to Replit Secrets:\n" +
    "1. Click the 'Secrets' (lock icon) in the left sidebar\n" +
    "2. Click 'Create Secret'\n" +
    "3. Name: GEMINI_API_KEY\n" +
    "4. Value: Your Google AI API key from https://ai.google.dev\n" +
    "5. Click 'Add Secret'\n" +
    "6. Refresh your app"
  );
}

const genAI = new GoogleGenerativeAI(apiKey || "");

export async function generateIdeas(prompt: string): Promise<string[]> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const systemPrompt = `You are a creative content strategist specializing in social media. Generate creative, engaging content ideas based on user prompts. Provide exactly 5 unique ideas in a JSON array format. Each idea should be detailed and actionable. Respond ONLY with valid JSON in this exact format: { "ideas": ["idea1", "idea2", "idea3", "idea4", "idea5"] }`;

    const response = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `${systemPrompt}\n\nUser prompt: ${prompt}`,
            },
          ],
        },
      ],
    });

    const text = response.response.text();
    const result = JSON.parse(text);
    return result.ideas || [];
  } catch (error) {
    if (error instanceof Error && error.message.includes("API key")) {
      throw new Error("Gemini API key not configured. Please add your GEMINI_API_KEY.");
    }
    throw new Error("Failed to generate ideas: " + (error instanceof Error ? error.message : "Unknown error"));
  }
}

export async function checkGrammar(text: string): Promise<{
  correctedText: string;
  suggestions: Array<{
    original: string;
    suggestion: string;
    explanation: string;
  }>;
}> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const systemPrompt = `You are an expert grammar checker and writing assistant. Analyze the text for grammatical errors, spelling mistakes, and style improvements. Provide the corrected text and a list of specific suggestions. Respond ONLY with valid JSON in this exact format: { "correctedText": "the corrected version", "suggestions": [{ "original": "error", "suggestion": "correction", "explanation": "why this is better" }] }`;

    const response = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `${systemPrompt}\n\nText to check:\n${text}`,
            },
          ],
        },
      ],
    });

    const responseText = response.response.text();
    const result = JSON.parse(responseText);
    return {
      correctedText: result.correctedText || text,
      suggestions: result.suggestions || [],
    };
  } catch (error) {
    if (error instanceof Error && error.message.includes("API key")) {
      throw new Error("Gemini API key not configured. Please add your GEMINI_API_KEY.");
    }
    throw new Error("Failed to check grammar: " + (error instanceof Error ? error.message : "Unknown error"));
  }
}
