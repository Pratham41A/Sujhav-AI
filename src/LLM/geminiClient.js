import { SujhavAIError } from '../errors.js';
import { ERROR_CODES, LLM_CONFIG } from '../config/defaults.js';
import { buildPrompt } from '../utils.js';

const TAG_SCHEMA = {
  type: 'OBJECT',
  properties: {
    dayParts: { type: 'ARRAY', items: { type: 'STRING' } },
    festivals: { type: 'ARRAY', items: { type: 'STRING' } },
    seasons: { type: 'ARRAY', items: { type: 'STRING' } },
  },
  required: ['dayParts', 'festivals', 'seasons'],
};

/**
 * @param {{ title: string, description: string }} product
 * @param {{apiKey: string}} llmConfig
 * @returns {Promise<{ dayParts: string[], festivals: string[], seasons: string[] }>}
 */
export async function resolveGemini(product, llmConfig) {

  const { apiKey } = llmConfig;
  const { baseUrl, model, timeOutMS, maxRetryAttempts, retryAttemptsOffSetMS } = LLM_CONFIG;
  const url = `${baseUrl}/models/${encodeURIComponent(model)}:generateContent`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: buildPrompt(product) }] }],
    generationConfig: {
      temperature: 0,
      responseMimeType: 'application/json',
      responseSchema: TAG_SCHEMA,
    },
  };

  let attempt = 0;
  while (attempt <= maxRetryAttempts) {
    ++attempt;
    let response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(timeOutMS),
      });
    } catch {
      if (attempt <= maxRetryAttempts) {
        await new Promise((resolve) => setTimeout(resolve, retryAttemptsOffSetMS * attempt));
        continue;
      }
      throw new SujhavAIError(ERROR_CODES.SERVER_ERROR, 'SERVER Maximum Retry Attempts Reached');
    }
    if (!response.ok) {
      if (attempt <= maxRetryAttempts) {
        await new Promise((resolve) => setTimeout(resolve, retryAttemptsOffSetMS * attempt));
        continue;
      }
      throw new SujhavAIError(ERROR_CODES.SERVER_ERROR, 'SERVER Maximum Retry Attempts Reached');
    }

    try {
      response = await response.json();
      response = response.candidates[0].content.parts[0].text;
      response = JSON.parse(response)
      return response;
    } catch {
      if (attempt <= maxRetryAttempts) {
        await new Promise((resolve) => setTimeout(resolve, retryAttemptsOffSetMS * attempt));
        continue;
      }
      throw new SujhavAIError(ERROR_CODES.SERVER_ERROR, 'SERVER Maximum Retry Attempts Reached');
    }
  }
}

