import { getLocalDateParts } from '../utils.js';

/**
 * @returns {'night'|'morning'|'afternoon'|'evening'}
 */
export function resolveDayPart() {
  const { hour } = getLocalDateParts();

  if (hour < 6 || hour >= 20) return 'night';
  if (hour < 12) return 'morning';
  if (hour < 16) return 'afternoon';

  return 'evening';
}