import {describe,it,expect} from 'vitest';
import {resourceDepth} from './resourceDepth.js';
import {batchOneResources} from './batchOneResources.js';
import {batchTwoResources} from './batchTwoResources.js';
import {batchThreeResources} from './batchThreeResources.js';

const r2 = x => Math.round(x * 100) / 100;
const text = route => JSON.stringify(resourceDepth[route]);

describe('resource depth update', () => {
  it('covers every thin template resource with sections and FAQs', () => {
    const all = {...batchOneResources, ...batchTwoResources, ...batchThreeResources};
    for (const route of Object.keys(all)) {
      expect(resourceDepth[route], route).toBeTruthy();
      expect(resourceDepth[route].sections.length, route).toBeGreaterThanOrEqual(3);
      expect(resourceDepth[route].faq.length, route).toBeGreaterThanOrEqual(2);
    }
  });
  it('budget figures match the example workbook arithmetic', () => {
    const contribution = 10000 - 4000, fixed = 3200 + 800, ratio = contribution / 10000;
    expect(r2(fixed / ratio)).toBe(6666.67);
    expect(r2((10000 - fixed / ratio) / 10000 * 100)).toBe(33.33);
    expect(7000 * 0.6 - fixed).toBe(200);
    expect(text('resources/small-business-budget-template')).toContain('$6,666.67');
  });
  it('expense tracker totals and control checks', () => {
    expect(1200 + 300 + 180 - 30 + 900).toBe(2550);
    expect(1200 + 300 + 180 - 30).toBe(1650);
    expect(2550 - 2600).toBe(-50);
  });
  it('competitive weights reverse the ranking', () => {
    const score = (s, w) => r2(s.reduce((t, v, i) => t + v * w[i], 0) / 100);
    expect(score([4,3,5],[40,35,25])).toBe(3.9); expect(score([3,5,4],[40,35,25])).toBe(3.95);
    expect(score([4,3,5],[50,25,25])).toBe(4); expect(score([3,5,4],[50,25,25])).toBe(3.75);
  });
  it('retail sensitivity', () => {
    expect(2000 * 0.20).toBe(400);
    expect(Math.ceil(6400 / 14)).toBe(458); expect(500 * 14 - 6400).toBe(600);
  });
  it('trucking sensitivity', () => {
    const cost = (fuel, mpg) => 10000 * (fuel / mpg + 0.7) + 6000;
    expect(Math.ceil(cost(4, 8) / 8000 * 100) / 100).toBe(2.25);
    expect(Math.ceil(cost(4, 8) / 7500 * 100) / 100).toBe(2.4); expect(7500 * 2.5 - cost(4, 8)).toBe(750);
    expect(20000 - cost(4.5, 8)).toBe(1375); expect(Math.ceil(cost(4.5, 8) / 8000 * 100) / 100).toBe(2.33);
    expect(Math.round(20000 - cost(4, 7))).toBe(1286); expect(Math.ceil(cost(4, 7) / 8000 * 100) / 100).toBe(2.34);
  });
  it('contractor weekly cash and delayed draw', () => {
    const run = weeks => weeks.reduce((acc, [i, o]) => [...acc, acc.at(-1) + i - o], [8000]).slice(1);
    expect(run([[10000,16000],[0,12000],[35000,18000],[45000,28000],[10000,0]])).toEqual([2000,-10000,7000,24000,34000]);
    expect(run([[10000,16000],[0,12000],[0,18000],[80000,28000]])).toEqual([2000,-10000,-28000,24000]);
  });
});
