import {describe, it, expect} from 'vitest';
import {variableCost} from './variableCostEngine.js';
import {variableCostTools} from './variableCostTool.js';
import {profitToolDefaults} from './ProfitToolCalculator.jsx';

describe('variable cost calculator (Semrush Batch N2)', () => {
  it('reproduces the quick answer and worked example from the default inputs', () => {
    const r = variableCost(profitToolDefaults.variableCost);
    expect(r.totalVariable).toBeCloseTo(6000, 10);
    expect(r.totalCost).toBeCloseTo(10000, 10);
    expect(r.averageVariable).toBeCloseTo(12, 10);
    expect(r.averageFixed).toBeCloseTo(8, 10);
    expect(r.averageTotal).toBeCloseTo(20, 10);
    expect(r.variableShare).toBeCloseTo(0.6, 10);
    const tool = variableCostTools['variable-cost-calculator'];
    for (const text of ['$6,000', '$10,000', '$20 per unit']) expect(tool.answer).toContain(text);
  });
  it('spreads fixed cost thinner at 1,000 units, as the example says', () => {
    const r = variableCost({...profitToolDefaults.variableCost, units:'1000'});
    expect(r.totalVariable).toBeCloseTo(12000, 10);
    expect(r.averageFixed).toBeCloseTo(4, 10);
    expect(r.averageTotal).toBeCloseTo(16, 10);
  });
  it('works from a known total variable cost', () => {
    const r = variableCost({mode:'totals', units:'500', totalVariable:'6000', fixedCosts:'4000'});
    expect(r.averageVariable).toBeCloseTo(12, 10);
    expect(r.averageTotal).toBeCloseTo(20, 10);
  });
  it('rejects blanks and negatives, and returns no per-unit cost at zero units', () => {
    expect(variableCost({...profitToolDefaults.variableCost, materials:''}).error).toBeTruthy();
    expect(variableCost({...profitToolDefaults.variableCost, fixedCosts:'-1'}).error).toBeTruthy();
    const zero = variableCost({...profitToolDefaults.variableCost, units:'0'});
    expect(zero.averageVariable).toBeNull();
    expect(zero.totalCost).toBe(4000);
  });
});

describe('Batch N2 guide worked examples', () => {
  it('reconciles the arithmetic shown on each new guide', () => {
    // marginal benefit
    expect((3500 - 3000) / 20).toBe(25); expect((3900 - 3500) / 20).toBe(20); expect((4200 - 3900) / 20).toBe(15);
    expect(20 * (25 - 18)).toBe(140); expect(20 * (20 - 18)).toBe(40); expect(20 * (15 - 18)).toBe(-60);
    // operating income
    expect(150000 + 36000 + 20000 + 14000 + 10000).toBe(230000); expect(500000 - 200000 - 230000).toBe(70000);
    expect(70000 + 3000 - 8000).toBe(65000); expect(65000 - 13000).toBe(52000); expect(52000 + 8000 + 13000).toBe(73000); expect(73000 + 14000).toBe(87000);
    // depreciation journal entry
    expect((36000 - 6000) / 5 / 12).toBe(500); expect(36000 - 3 * 6000).toBe(18000); expect(19000 + 18000).toBe(36000 + 1000);
    // start a cleaning business
    expect(24 * 160 - 24 * 8 - 24 * 15 - 250).toBe(3038); expect(3038 / 72).toBeCloseTo(42.19, 2);
    // photoshoot beginner price
    expect((3000 + 12000) / 60).toBe(250); expect(250 / 4).toBe(62.5); expect(250 / 25).toBe(10);
    // landscaping crew rate and planting job
    expect(20 * 1.2 * 2 + 22 + 8).toBe(78); expect(78 / 0.75).toBeCloseTo(104, 10); expect(3 * 104 + 240 * 1.2).toBeCloseTo(600, 10);
    // food truck budget and break-even
    expect(60000 + 5000 + 4000 + 1500 + 1000 + 2500 + 1500 + 15000).toBe(90500);
    expect(750 + 800 + 332 + 100 + 300 + 2400).toBe(4682); expect(14 * (1 - 0.32)).toBeCloseTo(9.52, 10); expect(Math.ceil(4682 / 9.52)).toBe(492);
  });
});
