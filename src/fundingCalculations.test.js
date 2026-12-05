import {describe,expect,it} from 'vitest';
import {amortizeFunding,propertyFunding,creditFunding} from './fundingCalculations.js';
import {fundingDefaults as demos} from './fundingTools.js';

describe('financing calculations',()=>{
  it('reconciles principal, zero-rate payments, and upfront fees',()=>{
    const r=amortizeFunding({principal:1200,rate:0,months:12,fee:50});
    expect(r.payment.toFixed(2)).toBe('100.00');
    expect(r.balloon.isZero()).toBe(true);
    expect(r.net.toFixed(2)).toBe('1150.00');
    expect(r.cost.toFixed(2)).toBe('50.00');
    expect(r.repayment.toFixed(2)).toBe('1200.00');
    expect(amortizeFunding({principal:1000,rate:12,months:3.5}).error).toBeTruthy();
  });
  it('matches an independent closed form and principal roll-forward',()=>{
    const r=amortizeFunding(demos['business-loan-calculator']), rate=.09/12;
    expect(r.payment.toNumber()).toBeCloseTo(50000*rate/(1-(1+rate)**-36),9);
    expect(r.schedule.reduce((s,row)=>s+row.principalPaid.toNumber(),0)).toBeCloseTo(50000,8);
    expect(r.cost.toFixed(2)).toBe('7739.52');
  });
  it('computes the CRE balloon from the remaining payment stream and checks coverage',()=>{
    const r=propertyFunding(demos['commercial-real-estate-loan-calculator']), rate=.06/12;
    expect(r.schedule).toHaveLength(60);
    expect(r.balloon.toNumber()).toBeCloseTo(r.payment.toNumber()*(1-(1+rate)**-240)/rate,7);
    expect(r.balloon.toFixed(2)).toBe('449660.43');
    expect(r.dscr.toFixed(2)).toBe('1.55');
    expect(r.ltv.toFixed(2)).toBe('0.80');
  });
  it('accrues actual days across draws and repayments using the chosen denominator',()=>{
    const d=demos['business-line-of-credit-calculator'], r=creditFunding(d);
    expect(r.schedule.map(row=>row.days)).toEqual([10,10,11]);
    expect(r.balance.toNumber()).toBe(11000);
    const dollarDays=10000*10+15000*10+11000*11;
    expect(r.interest.toNumber()).toBeCloseTo(dollarDays*.12/365,9);
    expect(creditFunding({...d,basis:360}).interest.toNumber()).toBeCloseTo(dollarDays*.12/360,9);
    expect(creditFunding({...d,events:[{date:d.end,kind:'Draw',amount:1}]}).error).toBeTruthy();
    expect(creditFunding({...d,events:[{date:d.start,kind:'Repayment',amount:10001}]}).error).toBeTruthy();
  });
});
