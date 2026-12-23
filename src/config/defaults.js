export const LLM_CONFIG = Object.freeze({
  provider: 'gemini',
  baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
  model: 'gemini-3.1-flash-lite-preview',
  timeOutMS: 50 * 1000,
  maxRetryAttempts: 1,
  retryAttemptsOffSetMS: 5 * 1000
});

export const ERROR_CODES = Object.freeze({
  CONFIG_ERROR: 'CONFIG_ERROR',
  SERVER_ERROR: 'SERVER_ERROR'
});

export const CONTEXTS = Object.freeze([
  'dayPart',
  'festival',
  'season',
]);

export const DAY_PARTS = Object.freeze([
  'night',
  'morning',
  'afternoon',
  'evening',
]);

export const CACHE_CONFIG = Object.freeze({
  keyPrefix: 'SUJHAV-AI',
});

export const TIME_ZONE_CONFIG = Object.freeze({
  timeZoneOffSetMS: 5.5 * 60 * 60 * 1000,
});

export const WEEKDAYS = Object.freeze([
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
]);