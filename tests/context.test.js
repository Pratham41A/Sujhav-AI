//npm run test -- tests/context.test.js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveDayPart } from '../src/context/dayPart.js';
import { resolveSeason } from '../src/context/season.js';
import { resolveFestival } from '../src/context/festival.js';
import { getLocalDateParts } from '../src/utils.js';

describe('Context', () => {
  it('Date Parts', () => {
    const { year, month, day, weekDay, hour, date } = getLocalDateParts();

    assert.deepEqual(
      {
        year,
        month,
        day,
        weekDay,
        hour
      },
      {
        year: 2026,
        month: 12,
        day: 23,
        weekDay: 'Wednesday',
        hour: 16,
      },
      'No Date Parts'
    );

    assert.ok(date instanceof Date, 'No Date Instance');
  });

  it('Day Part', () => {
    assert.equal(resolveDayPart(), "evening", "No Day Part");
  });

  it('Festival', () => {
    assert.equal(resolveFestival(), "Christmas", "No Festival");
  });

  it('Season', () => {
    assert.equal(resolveSeason(), "winter", "No Season");
  });
});
