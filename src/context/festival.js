import { FESTIVALS, getLocalDateParts } from '../utils.js';

/**
 * @returns {any}
 */
export function resolveFestival() {
  const { month, day } = getLocalDateParts();

  for (const festival of FESTIVALS) {
    const { name, start, end } = festival;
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
