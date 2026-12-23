import { resolveContext } from '../context/resolveContext.js';
import { buildProductRecommendationsKey } from '../utils.js';
import { startProgressiveFilter } from './progressiveFilter.js';

/**
 * @param {Record<string, any>} config
 * @returns {Promise<Array<{title: string, description: string}>>}
 */
export async function getProductRecommendations(config) {
  const { cache } = config
  const context = await resolveContext();
  const cacheKey = buildProductRecommendationsKey(context);

  let products = await cache.get(cacheKey);
  if (products) {
    return products
  }

  products = await startProgressiveFilter(context, config);

  await cache.set(
    cacheKey,
    JSON.stringify(products),
    1 * 60 * 60
  );

  return products;
}
