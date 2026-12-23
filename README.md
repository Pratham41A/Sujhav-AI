# `sujhav-ai`

> Plug-Play, Context-Aware Product Recommendations for Node.js.

## Installation

```javascript
npm install sujhav-ai redis
```

## Quick Start

```javascript
import { createClient } from 'redis';
import { createSujhav } from 'sujhav-ai';

const redisClient = createClient({ url: process.env.REDIS_URL });
await redisClient.connect();

const sujhav = createSujhav({
  llm: { apiKey: process.env.GEMINI_API_KEY },
  cache: { client: redisClient },
  idField: 'id',
  minProductCount: 1,
  fallBackProducts: [{ id: 'id', title: 'title' }],
  productAdapter: {
    async getByContext(filter) {
      return db.products.find(filter);
    },
  },
});

const products = await sujhav.getProductRecommendations();

const tags = await sujhav.generateProductTags({
  title: 'Title',
  description: 'Description',
});
```

## Configuration

| Option | Type | Description |
| :--- | :--- | :--- |
| `llm.apiKey` | `string` | Google Gemini API key. |
| `cache.client` | `RedisClient` | Connected Redis Client. |
| `productAdapter.getByContext` | `(filter) => Promise<Product[]>` | Get Filtered Products. |
| `idField` | `string` | Product Id Field. |
| `minProductCount` | `number` | Minimum Products Required. |
| `fallBackProducts` | `Product[]` | Fall Back Products. |