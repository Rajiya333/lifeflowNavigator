import { GoogleGenerativeAI } from "@google/generative-ai";

const getApiKey = () => {
  return process.env.NEXT_PUBLIC_GEMINI_API_KEY || "AIzaSyBqZbqjwUtItxJMFg2BZpJ0BuQ38DnQWXM";
};

const PROMPT_TEMPLATE = `
You are an empathetic, professional AI life coach. 
Break down this user problem into 3-7 actionable steps using psychological models (CBT, SMART, etc).

USER PROBLEM:
"{problem}"

FORMAT AS JSON:
{{
  "summary": "Short 1-sentence summary",
  "emotion": "Detected emotion",
  "type": "Problem category",
  "model": "Psychological model used",
  "steps": [
    {{ "id": "1", "text": "Task description", "timeEstimate": "5 mins" }}
  ],
  "reflection": "One supportive note"
}}
`;

const wait = (ms: number) => new Promise(res => setTimeout(res, ms));

async function attemptGeneration(modelName: string, problem: string, apiKey: string, retryCount = 0): Promise<any> {
  const genAI = new GoogleGenerativeAI(apiKey);

  try {
    // Some models in 2025 might require the full path or have different behavior
    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.7,
      }
    });

    const prompt = PROMPT_TEMPLATE.replace("{problem}", problem);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    if (!text) throw new Error("Empty response");

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const cleanedJson = jsonMatch ? jsonMatch[0] : text;

    return JSON.parse(cleanedJson);
  } catch (error: any) {
    if (error.message?.includes("429") && retryCount < 3) {
      const delay = (retryCount + 1) * 3000;
      await wait(delay);
      return attemptGeneration(modelName, problem, apiKey, retryCount + 1);
    }
    throw error;
  }
}

export async function generateActionPlan(problem: string) {
  const apiKey = getApiKey();

  /**
   * Verified models available in the December 2025 environment:
   * We use the most modern ones first.
   */
  const modelNames = [
    "gemini-2.0-flash",
    "gemini-2.5-flash",
    "gemini-2.0-flash-exp",
    "gemini-flash-latest"
  ];

  let lastError: any = null;

  for (const modelName of modelNames) {
    try {
      console.log(`Trying optimized 2025 model: ${modelName}`);
      const data = await attemptGeneration(modelName, problem, apiKey);
      return { ...data, modelUsed: modelName };
    } catch (error: any) {
      lastError = error;
      console.warn(`Model ${modelName} encountered an issue:`, error.message);

      // If it's a 404 (Not Found), try the next model immediately
      if (error.message?.includes("404")) continue;

      // If it's a 429 (Rate Limit) after retries, try the next model
      if (error.message?.includes("429")) continue;

      // For other errors, continue to fallback
      continue;
    }
  }

  // Final detailed error mapping
  let finalMsg = "Generation failed.";
  if (lastError?.message?.includes("404")) {
    finalMsg = "AI Access Error: No compatible Gemini models found for this key. Please ensure 'Generative Language API' is enabled in Google Cloud Console.";
  } else if (lastError?.message?.includes("429")) {
    finalMsg = "AI busy. Please wait 30 seconds.";
  } else if (lastError?.message?.includes("API key not valid")) {
    finalMsg = "Invalid API Key. Please update your .env file.";
  } else {
    finalMsg = lastError?.message || "Something went wrong while connecting to the AI.";
  }

  throw new Error(finalMsg);
}
