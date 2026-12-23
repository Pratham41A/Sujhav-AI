import { SEASONS, getLocalDateParts } from '../utils.js';

/**
 * @returns {any}
 */
export function resolveSeason() {
  const { month, day } = getLocalDateParts();

  for (const season of SEASONS) {
    const { name, start, end } = season;
    const [startDay, startMonth] = start.split('-').map(Number);
    const [endDay, endMonth] = end.split('-').map(Number);

    const isAfterStart = month > startMonth || (month === startMonth && day >= startDay);
    const isBeforeEnd = month < endMonth || (month === endMonth && day <= endDay);
    if (isAfterStart && isBeforeEnd) {
      return name;
    }
  }
  return null;
}
