import { SujhavAIError } from './errors.js';
import { ERROR_CODES } from './config/defaults.js';
import { RedisCache } from './cache/redisCache.js';
import { getProductRecommendations } from './recommendation/index.js';
import { generateProductTags } from './tag/generator.js';

function buildConfig(config) {
  if (!config) {
    throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'Configuration Missing');
  }

  const { llm, cache, productAdapter, idField, minProductCount, fallBackProducts } = config;
  if (!llm) {
    throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'LLM Configuration Missing');
  }

  const { apiKey } = llm;
  if (!apiKey) {
    throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'LLM Api Key Missing');
  }

  if (!cache) {
    throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'CACHE Configuration Missing');
  }

  const { client } = cache
  if (!client) {
    throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'CACHE Client Missing');
  }

  if (!productAdapter) {
    throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'PRODUCT Adapter Missing');
  }

  if (!idField) {
    throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'ID Field Missing');
  }

  if (!minProductCount || typeof minProductCount !== 'number' || minProductCount < 1) {
    throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'MINIMUM Product Count Missing');
  }

  if (!fallBackProducts) {
    throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'FALLBACK Products Missing');
  }

  return {
    llm,
    cache,
    productAdapter,
    idField,
    minProductCount,
    fallBackProducts
  };
}

/**
 * @param {Record<string, any>} userConfig
 */
export function createSujhav(userConfig) {
  const config = buildConfig(userConfig);
  const { cache: { client }, llm } = config;
  const cache = new RedisCache(client);
  config.cache = cache
  delete config.llm

  return {
    async getProductRecommendations() {
      return getProductRecommendations(config);
    },







    /**
     * @param {{ id: string, title: string, description: string }} product
     * @returns {Promise<{ id: string, tags: { dayParts: string[], festivals: string[], seasons: string[] } }>}
     */
    async generateProductTags(product) {
      if (!product) {
        throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'PRODUCT Missing');
      }

      const { id, title, description } = product;

      if (!id || !title || !description) {
        throw new SujhavAIError(ERROR_CODES.CONFIG_ERROR, 'PRODUCT Id, Title, and Description Missing');
      }

      const tags = await generateProductTags({ title, description }, llm);
      return {
        id,
        tags
      }
    },
  };
}
