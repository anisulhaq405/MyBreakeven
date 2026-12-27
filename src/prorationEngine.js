// Proration by days: a bill for part of a period, a plan change in the middle of a period, and a partial paycheck.
// Pure functions: inputs in, numbers out. Dates are read as UTC days, so time zones and clock changes never move them.
import {ZERO_OR_MORE, invalid, num, readAll} from './nichePriceEngine.js';

const DAY = 86400000;
const MAX_DAYS = 3660;
export const payFrequencies = {
  12:'Monthly (12 a year)', 24:'Twice a month (24 a year)', 26:'Every 2 weeks (26 a year)', 52:'Weekly (52 a year)',
};
export const cents = value => Math.round((value + Number.EPSILON) * 100) / 100;

export function readDate(text) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text ?? '');
  if (!match) return null;
  const time = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return new Date(time).toISOString().slice(0, 10) === text ? time / DAY : null;
}
// Both dates count.
export const daysBetween = (from, to) => to - from + 1;
export function weekdaysBetween(from, to) {
  let total = 0;
  // Day 0 (January 1, 1970) was a Thursday, so 0 = Sunday after adding 4.
  for (let day = from; day <= to; day++) { const weekday = (day + 4) % 7; if (weekday !== 0 && weekday !== 6) total++; }
  return total;
}

function readRange(input) {
  const [start, end, from, to] = ['start', 'end', 'from', 'to'].map(key => readDate(input[key]));
  if ([start, end, from, to].includes(null)) return {error:'Enter all four dates.'};
  if (end < start) return {error:'The period must end on or after the day it starts.'};
  if (to < from) return {error:'The last day used must be on or after the first day used.'};
  if (from < start || to > end) return {error:'The days used must fall inside the full period.'};
  if (daysBetween(start, end) > MAX_DAYS) return {error:'Use a period of 10 years or less.'};
  return {start, end, from, to, periodDays:daysBetween(start, end), usedDays:daysBetween(from, to)};
}

const split = (amount, periodDays, usedDays) => {
  const charge = cents(amount * usedDays / periodDays);
  return {amount, periodDays, usedDays, unusedDays:periodDays - usedDays, share:usedDays / periodDays, daily:amount / periodDays, charge, unused:cents(amount - charge)};
};

function byDates(input) {
  const amount = num(input.amount);
  if (!(amount >= 0)) return {error:ZERO_OR_MORE};
  const range = readRange(input);
  if (range.error) return range;
  const result = split(amount, range.periodDays, range.usedDays);
  // Month-long bills are the only ones where a 30-day or a 365-day rate is a real alternative.
  const monthly = range.periodDays >= 28 && range.periodDays <= 31;
  return {...result, methods:monthly ? [
    [`Actual days (÷ ${range.periodDays})`, result.charge],
    ['30-day month (÷ 30)', cents(amount / 30 * range.usedDays)],
    ['Yearly rate (× 12 ÷ 365)', cents(amount * 12 / 365 * range.usedDays)],
  ] : null};
}

function byDays(input) {
  const v = readAll(input, ['amount', 'periodDays', 'usedDays']);
  if (invalid(v)) return {error:ZERO_OR_MORE};
  if (v.periodDays <= 0) return {error:'Enter at least one day in the full period.'};
  if (v.usedDays > v.periodDays) return {error:'Days used cannot be more than the days in the full period.'};
  return {...split(v.amount, v.periodDays, v.usedDays), methods:null};
}

function planChange(input) {
  const v = readAll(input, ['oldPrice', 'newPrice', 'cycleDays', 'daysLeft']);
  if (invalid(v)) return {error:ZERO_OR_MORE};
  if (v.cycleDays <= 0) return {error:'Enter at least one day in the billing period.'};
  if (v.daysLeft > v.cycleDays) return {error:'Days left cannot be more than the days in the billing period.'};
  const credit = cents(v.oldPrice * v.daysLeft / v.cycleDays);
  const charge = cents(v.newPrice * v.daysLeft / v.cycleDays);
  const net = cents(charge - credit);
  return {...v, credit, charge, net, periodTotal:cents(v.oldPrice + net)};
}

function salary(input) {
  const annual = num(input.annual), frequency = Number(input.frequency);
  if (!(annual >= 0)) return {error:ZERO_OR_MORE};
  if (!payFrequencies[frequency]) return {error:'Choose how often you are paid.'};
  const range = readRange(input);
  if (range.error) return range;
  const periodWorkdays = weekdaysBetween(range.start, range.end), workdays = weekdaysBetween(range.from, range.to);
  if (periodWorkdays === 0) return {error:'The pay period has no weekdays. Check the dates.'};
  const fullPay = annual / frequency;
  const pay = cents(fullPay * workdays / periodWorkdays);
  return {annual, fullPay, periodWorkdays, workdays, pay, unpaid:cents(fullPay - pay), perDay:fullPay / periodWorkdays, ...{periodDays:range.periodDays, usedDays:range.usedDays}, methods:[
    [`Weekdays in the period (÷ ${periodWorkdays})`, pay],
    [`Calendar days (÷ ${range.periodDays})`, cents(fullPay * range.usedDays / range.periodDays)],
    ['Yearly salary ÷ 260 workdays', cents(annual / 260 * workdays)],
  ]};
}

const modes = {dates:byDates, days:byDays, plan:planChange, salary};
export function proration(input) {
  const mode = modes[input.mode] ? input.mode : 'dates';
  // The paycheck form keeps its own dates, so switching forms never mixes them.
  const source = mode === 'salary' ? {...input, start:input.payStart, end:input.payEnd, from:input.workFrom, to:input.workTo} : input;
  const result = modes[mode](source);
  return result.error ? result : {...result, mode};
}
