import {describe, expect, it} from 'vitest';
import {calculateYoy} from './yoyTool.js';

describe('year-over-year calculation', () => {
  it('compares the same period in positive, flat and declining scenarios', () => {
    expect(calculateYoy('80000','92000')).toEqual({base:80000,difference:12000,growth:15});
    expect(calculateYoy('80000','80000').growth).toBe(0);
    expect(calculateYoy('80000','72000').growth).toBe(-10);
    expect(calculateYoy('20','-5').growth).toBe(-125);
  });

  it('keeps absolute change when relative growth is unavailable', () => {
    expect(calculateYoy('0','10')).toEqual({base:0,difference:10,growth:null});
    expect(calculateYoy('-20000','-5000')).toEqual({base:-20000,difference:15000,growth:null});
    expect(calculateYoy('','0')).toBeNull();
    expect(calculateYoy('20abc','0')).toBeNull();
    expect(calculateYoy('1000000000001','0')).toBeNull();
  });
});
