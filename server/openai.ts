import OpenAI from "openai";

// Using OpenAI integration blueprint
// The newest OpenAI model is "gpt-5" which was released August 7, 2025. Do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || "sk-placeholder-key-not-set"
});

export async function generateIdeas(prompt: string): Promise<string[]> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content:
            "You are a creative content strategist specializing in social media. Generate creative, engaging content ideas based on user prompts. Provide 5 unique ideas in a JSON array format. Each idea should be detailed and actionable. Respond with JSON in this format: { 'ideas': ['idea1', 'idea2', 'idea3', 'idea4', 'idea5'] }",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 2048,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result.ideas || [];
  } catch (error) {
    if (error instanceof Error && error.message.includes("API key")) {
      throw new Error("OpenAI API key not configured. Please add your OPENAI_API_KEY.");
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
    const response = await openai.chat.completions.create({
      model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content:
            "You are an expert grammar checker and writing assistant. Analyze the text for grammatical errors, spelling mistakes, and style improvements. Provide the corrected text and a list of specific suggestions. Respond with JSON in this format: { 'correctedText': 'the corrected version', 'suggestions': [{ 'original': 'error', 'suggestion': 'correction', 'explanation': 'why this is better' }] }",
        },
        {
          role: "user",
          content: `Please check and correct this text:\n\n${text}`,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 4096,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return {
      correctedText: result.correctedText || text,
      suggestions: result.suggestions || [],
    };
  } catch (error) {
    if (error instanceof Error && error.message.includes("API key")) {
      throw new Error("OpenAI API key not configured. Please add your OPENAI_API_KEY.");
    }
    throw new Error("Failed to check grammar: " + (error instanceof Error ? error.message : "Unknown error"));
  }
}
