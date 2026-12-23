import { resolveDayPart } from './dayPart.js';
import { resolveSeason } from './season.js';
import { resolveFestival } from './festival.js';

/**
 * @returns {Promise<{ dayPart: string, festival: any, season: any }>}
 */
export async function resolveContext() {
  const [dayPart, festival, season] = await Promise.all([
    Promise.resolve(resolveDayPart()),
    Promise.resolve(resolveFestival()),
    Promise.resolve(resolveSeason()),
  ]);

  return {
    dayPart,
    festival,
    season,
  };
}
