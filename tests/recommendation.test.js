//npm run test -- tests/recommendation.test.js
import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createClient } from 'redis';

import { resolveContext } from '../src/context/resolveContext.js';
import { buildProductRecommendationsKey } from '../src/utils.js';
import { createSujhav } from '../src/index.js';

let redisClient;

describe('Product Recommendations', () => {
  before(async () => {
    const { REDIS_URL: url } = process.env;

    redisClient = createClient({ url });
    await redisClient.connect();
  });

  after(async () => {
    await redisClient.quit();
  });

  it('Fall Back', async () => {
    const { GEMINI_API_KEY: apiKey } = process.env;
    const context = await resolveContext();
    const productRecommendationsKey = buildProductRecommendationsKey(context);
    await redisClient.del(productRecommendationsKey)

    const fallBackProducts = [
      { id: 'Fall Back Id 1', title: 'Fall Back Product 1' }
    ];

    const sujhav = createSujhav({
      cache: { client: redisClient },
      minProductCount: 1,
      idField: 'id',
      fallBackProducts,
      llm: { apiKey },
      productAdapter: {
        async getByContext(filter) {
          return [];
        },
      },
    });

    const products = await sujhav.getProductRecommendations();

    assert.deepEqual(products, fallBackProducts, 'No Fall Back');

  });

  it('Cache', async () => {
    const { GEMINI_API_KEY: apiKey } = process.env;
    const context = await resolveContext();
    const productRecommendationsKey = buildProductRecommendationsKey(context);
    const cacheProducts = [
      { id: 'Cache Id 1', title: 'Cache Product 1' }
    ];
    await redisClient.set(productRecommendationsKey, JSON.stringify(cacheProducts), { EX: 1 * 60 * 60 })

    const sujhav = createSujhav({
      cache: { client: redisClient },
      minProductCount: 1,
      idField: 'id',
      fallBackProducts: [],
      llm: { apiKey },
      productAdapter: {
        async getByContext(filter) {
          return [];
        }
      },
    });

    const products = await sujhav.getProductRecommendations()

    assert.deepEqual(products, cacheProducts, 'No Cache');
  });
});
