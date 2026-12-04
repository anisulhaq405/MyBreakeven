import Decimal from 'decimal.js';

const Exact = Decimal.clone({precision: 40});

export const monthlyFields = [
  ['truck', 'Truck payment or lease', 1600],
  ['commissary', 'Commissary and storage', 900],
  ['overhead', 'Other monthly commitments', 1700],
  ['owner', 'Additional owner pay', 2500],
  ['profit', 'Profit target beyond owner pay', 1000],
];

export const dayFields = [
  ['days', 'Days in the modeled month', 16, 4, 31, 1],
  ['price', 'Average net ticket', 14, 16],
  ['variable', 'Food, packaging and other cost per order', 5, 6],
  ['rate', 'Percentage fees on ticket sales', 2.5, 2.5, 100],
  ['site', 'Site or event fee per day', 30, 350],
  ['setup', 'Day-specific labor, travel and setup', 30, 100],
  ['orders', 'Forecast completed orders per day', 65, 100, 100000, 1],
  ['hours', 'Hours actually serving customers per day', 5, 4, 24],
  ['throughput', 'Sustainable completed orders per hour', 18, 25, 100000],
];

export const foodTruckExample = {
  monthly: Object.fromEntries(monthlyFields.map(([key,,value]) => [key, value])),
  regular: Object.fromEntries(dayFields.map(([key,,value]) => [key, value])),
  event: Object.fromEntries(dayFields.map(([key,,,value]) => [key, value])),
};

export function calculateFoodTruck(input) {
  if (!input?.monthly || !input.regular || !input.event) return {error: 'Enter the monthly, regular-stop and event assumptions.'};
  const valid = (value, max = 1e7, whole = false) =>
    /^\d+(?:\.\d{1,2})?$/.test(String(value)) && Number(value) <= max &&
    (!whole || Number.isInteger(Number(value)));
  if (!monthlyFields.every(([key]) => valid(input.monthly[key])) ||
    !['regular', 'event'].every(type => dayFields.every(([key,,,,max,whole]) => valid(input[type][key], max, whole)))) {
    return {error: 'Check the marked input limits. Use nonnegative amounts with up to two decimal places, and whole trading days and forecast orders.'};
  }

  const day = (values) => {
    const [days, price, variable, rate, site, setup, orders, hours, throughput] =
      dayFields.map(([key]) => new Exact(values[key]));
    const contribution = price.times(new Exact(1).minus(rate.div(100))).minus(variable);
    const fixed = site.plus(setup);
    const capacity = hours.times(throughput).floor();
    return {
      days, price, orders, capacity, contribution, fixed,
      projected: orders.times(contribution).minus(fixed),
      dayThreshold: fixed.isZero() && contribution.gte(0) ? new Exact(0)
        : contribution.gt(0) ? fixed.div(contribution).ceil() : null,
    };
  };
  const regular = day(input.regular);
  const event = day(input.event);
  if (regular.days.plus(event.days).gt(31)) {
    return {error: 'The regular days and full event days must fit within 31 days combined. Give each date one day type.'};
  }
  const [truck, commissary, overhead, owner, profit] = monthlyFields.map(([key]) => new Exact(input.monthly[key]));
  const monthlyFixed = truck.plus(commissary).plus(overhead);
  const eventMonthly = event.projected.times(event.days);
  const regularDayCosts = regular.fixed.times(regular.days);
  const target = (requirement) => {
    const remaining = requirement.plus(regularDayCosts).minus(eventMonthly);
    if (remaining.gt(0) && (regular.days.isZero() || regular.contribution.lte(0))) return null;
    const orders = remaining.lte(0) ? new Exact(0) : remaining.div(regular.contribution).ceil();
    const evenDay = regular.days.isZero() ? null : orders.div(regular.days).ceil();
    const modeledCapacity = regular.capacity.times(regular.days);
    return {orders, evenDay, possible: orders.lte(modeledCapacity), sales: orders.times(regular.price)};
  };
  const projected = regular.projected.times(regular.days).plus(eventMonthly).minus(monthlyFixed);
  const eventMatchGap = regular.projected.plus(event.fixed);
  const eventMatchOrders = eventMatchGap.lte(0) ? new Exact(0)
    : event.contribution.gt(0) ? eventMatchGap.div(event.contribution).ceil() : null;
  return {
    regular, event, monthlyFixed, eventMatchOrders, eventMonthly, projected, afterOwner: projected.minus(owner),
    targetGap: projected.minus(owner).minus(profit),
    replacement: event.projected.minus(regular.projected),
    operating: target(monthlyFixed), funded: target(monthlyFixed.plus(owner).plus(profit)),
  };
}
