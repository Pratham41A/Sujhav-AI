export class SujhavAIError extends Error {
  /**
   * @param {string} code 
   * @param {string} message
   */
  constructor(code, message) {
    super(message);
    this.name = 'SujhavAIError';
    this.code = code;
  }
}
