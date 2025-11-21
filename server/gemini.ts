import { GoogleGenerativeAI } from "@google/generative-ai";

// Using Gemini integration blueprint
// The newest Gemini model is "gemini-2.5-flash" - do not change unless explicitly requested

// Try both GEMINI_API_KEY and GOOGLE_API_KEY for compatibility
const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

if (!apiKey) {
  console.error(
    "❌ ERROR: Gemini API key is not configured!\n" +
    "To fix this:\n" +
    "1. Go to https://ai.google.dev/\n" +
    "2. Click 'Get API Key' and create one\n" +
    "3. In Replit, click the 'Secrets' icon (lock) in the left sidebar\n" +
    "4. Click 'Create Secret'\n" +
    "5. Name: GOOGLE_API_KEY\n" +
    "6. Value: Paste your API key (starts with AIzaSy...)\n" +
    "7. Click 'Add Secret'\n" +
    "8. Refresh this page"
  );
}

const genAI = new GoogleGenerativeAI(apiKey || "");

// Helper function to extract JSON from markdown code blocks
function extractJSON(text: string): string {
  // Remove markdown code blocks if present
  const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    return jsonMatch[1].trim();
  }
  return text.trim();
}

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
    const cleanedText = extractJSON(text);
    const result = JSON.parse(cleanedText);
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
    const cleanedText = extractJSON(responseText);
    const result = JSON.parse(cleanedText);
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
