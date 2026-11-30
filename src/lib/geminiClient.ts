import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Generates content using the configured GEMINI_MODEL with automatic fallback
 * to secondary Flash models on transient 429/503/404 responses.
 */
export async function generateGeminiContent(
  apiKey: string,
  prompt: string,
  options?: { jsonMode?: boolean }
): Promise<{ text: string; model: string }> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const primary = process.env.GEMINI_MODEL || 'gemini-flash-latest';
  const candidates = Array.from(new Set([primary, 'gemini-3.8-flash']));

  let lastError: unknown;
  for (const modelName of candidates) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        ...(options?.jsonMode
          ? { generationConfig: { responseMimeType: 'application/json' } }
          : {}),
      });
      const res = await model.generateContent(prompt);
      return { text: res.response.text(), model: modelName };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError instanceof Error ? lastError : new Error('All Gemini models failed');
}
