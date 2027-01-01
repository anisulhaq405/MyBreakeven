import React from 'react';
import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {freeTools, netCashFlowBeforeCtr} from './freeTools.js';
import {calculateNetCash, netCashDefaults} from './netCashFlowEngine.js';
import {restoreToolCtr} from './netCashFlowCtrReview.js';
import NetCashFlowCalculator from './NetCashFlowCalculator.jsx';

describe('net cash flow intent review (2026-12-09)', () => {
  const tool = freeTools['net-cash-flow-calculator'];
  it('keeps snippet lengths and restores the previous record exactly', () => {
    expect(tool.title.length).toBeLessThanOrEqual(60);
    expect(tool.description.length).toBeGreaterThanOrEqual(120);
    expect(tool.description.length).toBeLessThanOrEqual(160);
    expect(restoreToolCtr(tool)).toBe(netCashFlowBeforeCtr);
    // January 2, 2027 adds five plain sections after the first one.
    expect(tool.sections.slice(7)).toEqual(netCashFlowBeforeCtr.sections);
  });
  it('matches the calculator engine for every stated figure', () => {
    const r = calculateNetCash(netCashDefaults);
    expect(r.totalReceipts).toBe(24000); expect(r.totalPayments).toBe(21500);
    expect(r.movement).toBe(2500); expect(r.closing).toBe(7500);
    expect([r.operating, r.investing, r.financing]).toEqual([2000, -3000, 3500]);
    const lower = calculateNetCash({...netCashDefaults, opOut: 22500});
    expect(lower.totalPayments).toBe(26000); expect(lower.movement).toBe(-2000); expect(lower.closing).toBe(3000);
  });
  it('renders the plain method and closing-balance formula with unique ids', () => {
    const html = renderToStaticMarkup(<NetCashFlowCalculator tool={tool} slug="net-cash-flow-calculator"/>);
    for (const id of ['how-to-calculate-net-cash-flow', 'closing-balance-formula']) {
      expect(html).toContain(`id="${id}"`); expect(html).toContain(`href="#${id}"`);
    }
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
