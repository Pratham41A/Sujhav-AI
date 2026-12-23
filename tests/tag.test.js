//npm run test -- tests/tag.test.js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { generateProductTags } from '../src/tag/generator.js';

describe('Tag', () => {
  const apiKey = process.env.GEMINI_API_KEY;

  const cases = [
    {
      input: {
        title: 'Modak',
        description: 'Steamed Sweet Stuffed with Coconut and Jaggery',
      },
      output: {
        dayParts: [],
        festivals: ['Ganesh Chaturthi'],
        seasons: ['monsoon'],
      },
    },
    {
      input: {
        title: 'Kaju Katli',
        description:
          'Diamond-Shaped Cashew Fudge Topped with Silver Leaf',
      },
      output: {
        dayParts: [],
        festivals: ['Diwali'],
        seasons: ['autumn'],
      },
    },
    {
      input: {
        title: 'Aam Panna',
        description:
          'Refreshingly Chilled Drink Made from Roasted Raw Mangoes, Mint and Black Salt',
      },
      output: {
        dayParts: ['afternoon'],
        festivals: [],
        seasons: ['summer'],
      },
    },
    {
      input: {
        title: 'Potato Chips',
        description:
          'Thinly Sliced and Crispy Potato with Light Seasoning of Salt',
      },
      output: {
        dayParts: [],
        festivals: [],
        seasons: [],
      },
    },
  ];

  for (const { input, output } of cases) {
    it(`Generations`, async () => {
      const { dayParts, festivals, seasons } = await generateProductTags(input, {
        apiKey,
      });
      const { dayParts: outputDayParts, festivals: outputFestivals, seasons: outputSeasons } = output
      assert.deepEqual(dayParts, outputDayParts, `No Day Parts`);
      assert.deepEqual(festivals, outputFestivals, `No Festivals`);
      assert.deepEqual(seasons, outputSeasons, `No Seasons`);
    });
  }
});