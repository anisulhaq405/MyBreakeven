// Snow removal and plowing price engine (December 31, 2026). Pure functions: inputs in, numbers out.
import {MARGIN_LIMIT, ZERO_OR_MORE, atPrice, blank, invalid, num, priceForMargin, readAll, roundUpTo} from './nichePriceEngine.js';

const SQFT_PER_ACRE = 43560;
const BASE_INCHES = 3; // On-site minutes are entered for snow up to this depth.
export const snowDepths = [3, 6, 9, 12];

const common = ['inches', 'extraTime', 'walkMinutes', 'driveMinutes', 'crewPay', 'equipmentHour', 'miles', 'mileCost', 'saltRate', 'saltPrice', 'seasonOverhead', 'customers', 'visits', 'margin', 'feeRate', 'feeFixed', 'months', 'seasonDiscount'];

export function snowPrice(input) {
  const lot = input.site === 'lot';
  const v = readAll(input, [...common, ...(lot ? ['acres', 'acresHour'] : ['minutes', 'saltArea'])]);
  if (invalid(v)) return {error: ZERO_OR_MORE};
  if (v.inches <= 0) return {error: 'Enter a snow depth above zero.'};
  if (lot && (v.acres <= 0 || v.acresHour <= 0)) return {error: 'Enter a lot size and plowing speed above zero.'};
  if (v.customers < 1 || v.visits < 1 || v.months < 1) return {error: 'Enter at least one customer, one visit and one payment.'};
  if (v.seasonDiscount >= 100) return {error: 'The seasonal discount must stay below 100%.'};
  const margin = v.margin / 100, feeRate = v.feeRate / 100;
  if (margin + feeRate >= 1) return {error: MARGIN_LIMIT};
  const currentPrice = blank(input.currentPrice) ? null : num(input.currentPrice);
  if (currentPrice !== null && (!Number.isFinite(currentPrice) || currentPrice < 0)) return {error: ZERO_OR_MORE};

  const step = lot ? 25 : 5;
  const baseMinutes = lot ? v.acres / v.acresHour * 60 : v.minutes;
  const saltArea = lot ? v.acres * SQFT_PER_ACRE : v.saltArea;
  const saltPounds = input.salt === 'yes' ? saltArea / 1000 * v.saltRate : 0;
  const salt = saltPounds * v.saltPrice;
  const travel = v.miles * v.mileCost;
  const overhead = v.seasonOverhead / v.customers / v.visits;

  // Deeper snow takes longer. Up to 3 inches uses the base time; each further 3 inches adds extraTime %.
  const run = inches => {
    const clearing = baseMinutes * (1 + v.extraTime / 100 * Math.max(0, inches - BASE_INCHES) / 3);
    const minutes = clearing + v.walkMinutes + v.driveMinutes;
    const labor = minutes / 60 * v.crewPay, equipment = clearing / 60 * v.equipmentHour;
    const direct = labor + equipment + travel + salt;
    const cost = direct + overhead;
    const exact = priceForMargin(cost, margin, feeRate, v.feeFixed);
    return {inches, clearing, minutes, labor, equipment, direct, cost, exact, price: roundUpTo(exact, step)};
  };
  const main = run(v.inches);
  if (main.minutes <= 0) return {error: 'Enter the time this visit takes.'};
  const sale = atPrice(main.price, main.cost, feeRate, v.feeFixed);

  // Seasonal deal: one fixed price for the winter, paid in equal parts.
  const season = Math.ceil(main.price * v.visits * (1 - v.seasonDiscount / 100) - 1e-9);
  const seasonFees = season * feeRate + v.feeFixed * v.months;
  const customerOverhead = v.seasonOverhead / v.customers;
  const seasonLeft = season - seasonFees - customerOverhead;
  const perPushFee = main.price * feeRate + v.feeFixed;
  const winters = [0.5, 0.75, 1, 1.25, 1.5].map(factor => Math.max(1, Math.round(v.visits * factor)));
  return {
    ...main, lot, fee: sale.fee, profit: sale.profit, margin: sale.margin, travel, salt, saltPounds, overhead,
    minimum: (main.cost + v.feeFixed) / (1 - feeRate),
    perHour: main.price / (main.minutes / 60),
    perAcre: lot ? main.price / v.acres : null,
    depths: snowDepths.map(run),
    season, monthly: season / v.months, months: v.months, visits: v.visits,
    seasonBreakEven: main.direct > 0 && seasonLeft > 0 ? Math.floor(seasonLeft / main.direct + 1e-9) : 0,
    winters: [...new Set(winters)].map(visits => ({
      visits,
      perPush: visits * (main.price - perPushFee - main.direct) - customerOverhead,
      seasonal: seasonLeft - visits * main.direct,
    })),
    current: currentPrice === null ? null : atPrice(currentPrice, main.cost, feeRate, v.feeFixed),
  };
}

export const snowDrivewayDefaults = {site:'driveway', minutes:'25', acres:'1', acresHour:'1.5', inches:'4', extraTime:'25', walkMinutes:'5', driveMinutes:'10', crewPay:'25', equipmentHour:'15', miles:'2', mileCost:'0.765', salt:'yes', saltArea:'800', saltRate:'2.25', saltPrice:'0.30', seasonOverhead:'2400', customers:'20', visits:'12', margin:'20', feeRate:'3.3', feeFixed:'0.30', months:'5', seasonDiscount:'10', currentPrice:''};
export const snowLotDefaults = {...snowDrivewayDefaults, site:'lot', walkMinutes:'40', driveMinutes:'20', crewPay:'30', equipmentHour:'45', miles:'8', saltPrice:'0.10', seasonOverhead:'12000', customers:'8'};
