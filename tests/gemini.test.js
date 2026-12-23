//npm run test -- tests/gemini.test.js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { LLM_CONFIG } from '../src/config/defaults.js';

async function getGenerateContentModels(apiKey) {

  const url = new URL(`${LLM_CONFIG.baseUrl}/models`);

  const response = await fetch(url, {
    headers: {
      'x-goog-api-key': apiKey,
    },
  });

  let { models } = await response.json();
  /* 
  /	REGEX Start
  ^	String Start
  \/ Match Literal /
  /	REGEX End 
  */
  models = models.filter((model) => model.supportedGenerationMethods.includes('generateContent')).map((model) => model.name.replace(/^models\//, ''))

  return models;
}

describe('Gemini', () => {
  it('Generate Content Models', async () => {
    const apiKey = process.env.GEMINI_API_KEY;
    const models = await getGenerateContentModels(apiKey);

    assert.ok(models.length > 0, 'No Gemini Generate Content Models');

    console.log('Gemini Generate Content Models:', models);

    return models;
  });
});
