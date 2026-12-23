export class RedisCache {
  /**
   * @param {Record<string, any>} client 
   */
  constructor(client) {
    this.client = client;
  }
  /**
   * @param {string} key
   * @returns {Promise<any>}
   */
  async get(key) {
    try {
      const raw = await this.client.get(key);
      try {
        return JSON.parse(raw);
      } catch {
        return raw;
      }
    } catch {
      return null;
    }
  }

  /**
   * @param {string} key
   * @param {any} value
   * @param {number} ttlSeconds
   * @returns {Promise<void>}
   */
  async set(key, value, ttlSeconds) {
    try {
      await this.client.set(key, value, { EX: ttlSeconds });
      return;
    } catch {
      return;
    }
  }

  /**
   * @param {string} key
   * @returns {Promise<boolean>}
   */
  async del(key) {
    try {
      await this.client.del(key);
      return true;
    } catch {
      return false;
    }
  }
}