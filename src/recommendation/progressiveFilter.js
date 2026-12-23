import { CONTEXTS } from '../config/defaults.js';

/**
 * @param {Record<string, any>} context
 * @param {Record<string, any>} config
 * @returns {Promise<any[]>}
 */
export async function startProgressiveFilter(context, config) {
  const { productAdapter, idField, minProductCount, fallBackProducts } = config;

  const contextKeys = [];
  for (const key of CONTEXTS) {
    if (context[key]) {
      contextKeys.push(key);
    }
  }

  const productMap = new Map();

  const addProducts = (results) => {
    if (Array.isArray(results)) {
      for (const product of results) {
        if (productMap.size >= minProductCount) break;
        const id = product[idField];
        if (!productMap.has(id)) {
          productMap.set(id, product);
        }
      }
    }
  };

  while (contextKeys.length > 0) {
    const filter = {};

    for (const key of contextKeys) {
      filter[key] = context[key];
    }

    contextKeys.shift()

    const results = await productAdapter.getByContext(filter);
    addProducts(results);
    if (productMap.size >= minProductCount) {
      return Array.from(productMap.values());
    }
  }

  if (productMap.size < minProductCount) {
    productMap.clear();
    addProducts(fallBackProducts);
  }

  return Array.from(productMap.values());
}
