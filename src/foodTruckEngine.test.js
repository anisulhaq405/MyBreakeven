import {describe, expect, it} from 'vitest';
import {calculateFoodTruck, foodTruckExample} from './foodTruckEngine.js';

describe('food truck break-even', () => {
  it('reconciles both day types and the whole-order boundaries', () => {
    const result = calculateFoodTruck(foodTruckExample);
    expect(result.regular.contribution.toNumber()).toBe(8.65);
    expect(result.event.contribution.toNumber()).toBe(9.6);
    expect(result.event.dayThreshold.toNumber()).toBe(47);
    expect(result.eventMonthly.toNumber()).toBe(2040);
    expect(result.replacement.toNumber()).toBe(7.75);
    expect(result.eventMatchOrders.toNumber()).toBe(100);
    expect(result.operating.orders.toNumber()).toBe(361);
    expect(result.operating.evenDay.toNumber()).toBe(23);
    expect(result.funded.orders.toNumber()).toBe(766);
    expect(result.funded.evenDay.toNumber()).toBe(48);
    expect(result.projected.toNumber()).toBe(5876);
  });

  it('reports a held event as a loss even when no event orders are sold', () => {
    const result = calculateFoodTruck({...foodTruckExample,event:{...foodTruckExample.event,orders:0}});
    expect(result.eventMonthly.toNumber()).toBe(-1800);
    expect(result.operating.orders.toNumber()).toBe(805);
  });

  it('distinguishes an unavailable target from a capacity shortfall and zero required orders', () => {
    const impossible = calculateFoodTruck({...foodTruckExample,regular:{...foodTruckExample.regular,rate:100}});
    expect(impossible.operating).toBeNull();
    const constrained = calculateFoodTruck({...foodTruckExample,regular:{...foodTruckExample.regular,hours:1}});
    expect(constrained.operating.possible).toBe(false);
    const eventsOnly = calculateFoodTruck({
      ...foodTruckExample, regular:{...foodTruckExample.regular,days:0}, event:{...foodTruckExample.event,days:20},
    });
    expect(eventsOnly.funded.orders.toNumber()).toBe(0);
    expect(eventsOnly.funded.evenDay).toBeNull();
  });

  it('rejects overbooked months and partial order counts', () => {
    expect(calculateFoodTruck({...foodTruckExample,event:{...foodTruckExample.event,days:16}}).error).toMatch(/31 days/);
    expect(calculateFoodTruck({...foodTruckExample,event:{...foodTruckExample.event,orders:5.5}}).error).toBeTruthy();
  });
});
