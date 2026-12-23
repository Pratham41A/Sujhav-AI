import { resolveGemini } from '../LLM/geminiClient.js';

/**
 * @param {{ title: string, description: string }} product
 * @param {{apiKey: string}} llmConfig
 * @returns {Promise<{ dayParts: string[], festivals: string[], seasons: string[] }>}
 */
export async function generateProductTags(product, llmConfig) {
  const tags = await resolveGemini(product, llmConfig);

  return tags;
}
