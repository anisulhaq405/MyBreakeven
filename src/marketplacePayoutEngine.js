// Poshmark and Mercari payout engines (December 23, 2026), US sellers.
// Pure functions: inputs in, numbers out. Money stays unrounded until display.
import {ZERO_OR_MORE, invalid, readAll} from './nichePriceEngine.js';

const cents = value => Math.ceil(value * 100 - 1e-7) / 100;
const PERCENT_LIMIT = 'The offer discount must stay below 100%.';

// Poshmark: $2.95 under $15, 20% from $15. The fee uses the item price only.
export const POSHMARK_SHIPPING = 6.49;
export const poshmarkFee = price => price <= 0 ? 0 : price < 15 ? Math.min(2.95, price) : price * 0.2;
// Label upgrades taken from seller earnings since October 26, 2026.
export const poshmarkWeights = {
  standard:{label:'Up to 5 lb', upgrade:0},
  w10:{label:'5.01 to 10 lb', upgrade:5},
  w15:{label:'10.01 to 15 lb', upgrade:10},
  w25:{label:'15.01 to 25 lb', upgrade:15},
};
// Lowest price whose payout reaches `need`. Checks the flat-fee side first, because it is cheaper.
export const poshmarkPriceFor = need => {
  if (need <= 0) return 0;
  const flat = cents(need + 2.95);
  return flat < 15 ? flat : Math.max(15, cents(need / 0.8));
};

// Mercari: 10% of the item price plus any shipping the buyer pays.
export const MERCARI_FEE = 0.1;
export const MERCARI_BUYER_FEE = 0.036;
export const MERCARI_INSTANT_PAY = 3;
// Lowest "Best rate" prepaid label per weight, effective October 19, 2026. Media Mail and envelopes excluded.
export const mercariLabels = {
  oz4:{label:'Up to 4 oz', cost:5.39, carrier:'USPS Ground Advantage'},
  oz8:{label:'Up to 8 oz', cost:5.99, carrier:'USPS Ground Advantage'},
  oz12:{label:'Up to 12 oz', cost:7.39, carrier:'USPS Ground Advantage'},
  lb1:{label:'Up to 1 lb', cost:7.99, carrier:'USPS Ground Advantage'},
  lb2:{label:'Up to 2 lb', cost:8.49, carrier:'UPS SurePost or FedEx Economy'},
  lb3:{label:'Up to 3 lb', cost:8.69, carrier:'UPS SurePost or FedEx Economy'},
  lb4:{label:'Up to 4 lb', cost:8.99, carrier:'UPS SurePost or FedEx Economy'},
  lb5:{label:'Up to 5 lb', cost:9.39, carrier:'UPS SurePost or FedEx Economy'},
  lb10:{label:'Up to 10 lb', cost:12.49, carrier:'FedEx Economy'},
};

const OFFER_STEPS = [0, 10, 15, 20, 25, 30, 40];

// The same item on other marketplaces. Buyer pays shipping everywhere; buyer sales tax is left out.
export function comparePlatforms(price, shipping, sellerCosts) {
  const total = price + shipping;
  const rows = [
    ['Poshmark', poshmarkFee(price)],
    ['Mercari', total * MERCARI_FEE],
    ['eBay, most categories', total * 0.136 + (total <= 10 ? 0.3 : 0.4)],
    ['Whatnot, standard rate', price * 0.08 + total * 0.029 + 0.3],
  ];
  return rows.map(([name, fee]) => ({name, fee, payout: price - fee, profit: price - fee - sellerCosts}));
}

// Whole-dollar list price that still pays `need` after the offer discount.
const listPriceFor = (need, offerRate, startPrice, payoutAt) => {
  let list = Math.ceil(startPrice / (1 - offerRate) - 1e-9);
  while (payoutAt(list * (1 - offerRate)) < need - 1e-9) list += 1;
  return list;
};

export function poshmarkProfit(input) {
  const v = readAll(input, ['price', 'itemCost', 'shipDiscount', 'upgrade', 'supplies', 'ads', 'minutes', 'goal', 'offer', 'offerShip', 'bundle']);
  if (invalid(v)) return {error: ZERO_OR_MORE};
  if (v.offer >= 100) return {error: PERCENT_LIMIT};
  const offerRate = v.offer / 100;
  const ownCosts = v.itemCost + v.supplies + v.ads;
  const sale = (price, shipDiscount = v.shipDiscount) => {
    const fee = poshmarkFee(price);
    const payout = price - fee - shipDiscount - v.upgrade;
    const profit = payout - ownCosts;
    return {price, fee, feeShare: price > 0 ? fee / price : null, payout, profit, margin: price > 0 ? profit / price : null};
  };
  const main = sale(v.price);
  const costsAtSale = ownCosts + v.shipDiscount + v.upgrade;
  const offerCosts = ownCosts + v.offerShip + v.upgrade;
  const items = Math.max(1, Math.round(v.bundle));
  const separateFees = poshmarkFee(v.price) * items, bundleFees = poshmarkFee(v.price * items);
  return {
    ...main, shipDiscount: v.shipDiscount, upgrade: v.upgrade, itemCost: v.itemCost, supplies: v.supplies, ads: v.ads, offer: v.offer, offerShip: v.offerShip, goal: v.goal,
    roi: v.itemCost > 0 ? main.profit / v.itemCost : null,
    perHour: v.minutes > 0 ? main.profit / (v.minutes / 60) : null,
    breakEven: poshmarkPriceFor(costsAtSale),
    lowestOffer: poshmarkPriceFor(offerCosts),
    targetPrice: poshmarkPriceFor(offerCosts + v.goal),
    listPrice: listPriceFor(offerCosts + v.goal, offerRate, poshmarkPriceFor(offerCosts + v.goal), price => price - poshmarkFee(price)),
    offers: OFFER_STEPS.map(step => ({step, ...sale(v.price * (1 - step / 100), step === 0 ? v.shipDiscount : v.offerShip)})),
    bundle: {items, separateFees, bundleFees, saving: separateFees - bundleFees},
    platforms: comparePlatforms(v.price, 7.99, ownCosts),
  };
}

export function mercariProfit(input) {
  const v = readAll(input, ['price', 'label', 'itemCost', 'supplies', 'minutes', 'goal', 'offer', 'cashOutSales']);
  if (invalid(v)) return {error: ZERO_OR_MORE};
  if (v.offer >= 100) return {error: PERCENT_LIMIT};
  if (input.payout === 'instant' && v.cashOutSales < 1) return {error: 'Enter at least one sale per cash-out.'};
  const offerRate = v.offer / 100;
  const buyerPays = input.shipping !== 'seller';
  const cashOut = input.payout === 'instant' ? MERCARI_INSTANT_PAY / v.cashOutSales : 0;
  const ownCosts = v.itemCost + v.supplies + cashOut;
  const sale = (price, buyerShips = buyerPays) => {
    const feeBase = price + (buyerShips ? v.label : 0);
    const fee = feeBase * MERCARI_FEE;
    const labelPaid = buyerShips ? 0 : v.label;
    const payout = price - fee - labelPaid;
    const profit = payout - ownCosts;
    return {price, fee, labelPaid, payout, profit, buyerTotal: feeBase * (1 + MERCARI_BUYER_FEE), feeShare: price > 0 ? fee / price : null, margin: price > 0 ? profit / price : null};
  };
  const payoutAt = price => sale(price).payout;
  // Mercari prices start at $1.
  const priceFor = need => Math.max(1, cents((need + (buyerPays ? v.label * MERCARI_FEE : v.label)) / (1 - MERCARI_FEE)));
  const main = sale(v.price);
  return {
    ...main, buyerPays, label: v.label, itemCost: v.itemCost, supplies: v.supplies, cashOut, offer: v.offer, goal: v.goal,
    roi: v.itemCost > 0 ? main.profit / v.itemCost : null,
    perHour: v.minutes > 0 ? main.profit / (v.minutes / 60) : null,
    breakEven: priceFor(ownCosts),
    targetPrice: priceFor(ownCosts + v.goal),
    listPrice: listPriceFor(ownCosts + v.goal, offerRate, priceFor(ownCosts + v.goal), payoutAt),
    offers: [0, 5, 10, 15, 20, 30].map(step => ({step, ...sale(v.price * (1 - step / 100))})),
    shippingChoice: {
      buyer: sale(v.price, true),
      sellerSamePrice: sale(v.price, false),
      sellerRaised: sale(v.price + v.label, false),
    },
    platforms: comparePlatforms(v.price, v.label, v.itemCost + v.supplies),
  };
}
