import { readFileSync } from 'node:fs';
import { CACHE_CONFIG, DAY_PARTS, TIME_ZONE_CONFIG, WEEKDAYS } from './config/defaults.js';

/**
 * @returns {Array<{ name: string, start: string, end: string }>}
 */
export const FESTIVALS = Object.freeze(
  JSON.parse(readFileSync(new URL('./data/festivals.json', import.meta.url), 'utf8'))
);

/**
 * @returns {Array<{ name: string, start: string, end: string }>}
 */
export const SEASONS = Object.freeze(
  JSON.parse(readFileSync(new URL('./data/seasons.json', import.meta.url), 'utf8'))
);

const dayParts = DAY_PARTS.join(', ');
const seasonsNames = [...new Set(SEASONS.map(({ name }) => name))].join(', ');
const festivalsNames = [...new Set(FESTIVALS.map(({ name }) => name))].join(', ');

/**
 * @returns {{
 *   year: number,
 *   month: number,
 *   day: number,
 *   weekDay: string,
 *   hour: number,
 *   date: Date
 * }}
 */
export function getLocalDateParts() {
  const { timeZoneOffSetMS } = TIME_ZONE_CONFIG;

  const date = new Date();

  const localDate = new Date(date.getTime() + timeZoneOffSetMS);

  const year = localDate.getUTCFullYear();
  const month = localDate.getUTCMonth() + 1;
  const day = localDate.getUTCDate();
  const weekDay = WEEKDAYS[localDate.getUTCDay()];
  const hour = localDate.getUTCHours();

  return {
    year,
    month,
    day,
    weekDay,
    hour,
    date: localDate,
  };
}

/**
 * @param {Record<string, any>} context
 * @returns {string}
 */
export function buildProductRecommendationsKey(context) {
  const { dayPart, festival, season } = context;
  const { keyPrefix } = CACHE_CONFIG;
  return `${keyPrefix}:${dayPart}:${festival}:${season}`;
}

/**
 * @param {{ title: string, description: string }} product
 * @returns {string}
 */
export function buildPrompt(product) {
  const { title, description } = product;
  const prompt = readFileSync(new URL('./tag/prompt.md', import.meta.url), 'utf8');

  const placeHoldersValue = {
    title,
    description,
    dayParts,
    festivals: festivalsNames,
    seasons: seasonsNames
  };

  /*
    /        REGEX Start
    \{\{     Match Literal {{ 
    (        Start Param
    [a-zA-Z] Match Any Lower/Upper Case Letters
    +        Match One or More Lower/Upper Case Letters
    )        End Param
    }}       Match Literal }}
    /        REGEX End
    g        All Matches
  */
  return prompt.replace(/\{\{([a-zA-Z]+)}}/g, (_, param) => placeHoldersValue[param]);
}
