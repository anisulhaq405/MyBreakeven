// Calculation engine for the December 2026 profit and pricing calculators.
// Every function is pure: inputs in, numbers out. Money stays unrounded until display.

const num = value => {
  if (value === '' || value === null || value === undefined) return NaN;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : NaN;
};
const bad = (...values) => values.some(value => !Number.isFinite(value));
const ceilCents = value => Math.ceil(value * 100 - 1e-9) / 100;

// Contribution margin: price minus variable cost, per unit and as a ratio of price.
export function contributionMargin(input) {
  if (input.mode === 'totals') {
    const sales = num(input.sales), variableTotal = num(input.variableTotal), fixedCosts = num(input.fixedCosts), sold = input.totalUnits === '' || input.totalUnits == null ? 0 : num(input.totalUnits);
    if (bad(sales, variableTotal, fixedCosts, sold) || sales <= 0 || variableTotal < 0 || fixedCosts < 0 || sold < 0) return {error:'Enter total sales above zero and zero or more for the other inputs.'};
    const total = sales - variableTotal, ratio = total / sales, perUnit = sold > 0 ? total / sold : null;
    return {totals: true, perUnit, ratio, total, revenue: sales, variableTotal, profit: total - fixedCosts, breakEvenUnits: perUnit > 0 ? Math.ceil(fixedCosts / perUnit - 1e-9) : null, breakEvenSales: total > 0 ? fixedCosts / ratio : null};
  }
  const price = num(input.price), variable = num(input.variableCost), units = num(input.units), fixed = num(input.fixedCosts);
  if (bad(price, variable, units, fixed) || price <= 0 || variable < 0 || units < 0 || fixed < 0) return {error:'Enter a selling price above zero and zero or more for the other inputs.'};
  const perUnit = price - variable;
  const ratio = perUnit / price;
  const total = perUnit * units;
  const revenue = price * units;
  const profit = total - fixed;
  const breakEvenUnits = perUnit > 0 ? Math.ceil(fixed / perUnit - 1e-9) : null;
  const breakEvenSales = perUnit > 0 ? fixed / ratio : null;
  return {perUnit, ratio, total, revenue, variableTotal: variable * units, profit, breakEvenUnits, breakEvenSales};
}

// Markup and margin share the same profit but use different bases: cost for markup, price for margin.
export const markupToMargin = markup => markup / (1 + markup);
export const marginToMarkup = margin => margin < 1 ? margin / (1 - margin) : null;

export function markupMargin(input) {
  const cost = num(input.cost), mode = input.mode || 'markup';
  if (bad(cost) || cost <= 0) return {error:'Enter a unit cost above zero.'};
  let price;
  if (mode === 'markup') {
    const markup = num(input.markup) / 100;
    if (bad(markup) || markup < 0) return {error:'Enter a markup of zero or more.'};
    price = cost * (1 + markup);
  } else if (mode === 'margin') {
    const margin = num(input.margin) / 100;
    if (bad(margin) || margin < 0 || margin >= 1) return {error:'Enter a target margin from 0% to below 100%. A 100% margin would need an unlimited price.'};
    price = cost / (1 - margin);
  } else {
    price = num(input.price);
    if (bad(price) || price <= 0) return {error:'Enter a selling price above zero.'};
  }
  const profit = price - cost;
  return {price, profit, markup: profit / cost, margin: profit / price};
}

// Photography cost of doing business: annual overhead and salary goal spread over the sessions you can sell.
export function photographyCodb(input) {
  const overhead = num(input.overhead), salary = num(input.salary), tax = num(input.taxRate) / 100;
  const sessions = num(input.sessions), direct = num(input.directCost), hours = num(input.hoursPerSession);
  if (bad(overhead, salary, tax, sessions, direct, hours) || overhead < 0 || salary < 0 || direct < 0 || hours < 0) return {error:'Enter zero or more for each cost and time input.'};
  if (tax < 0 || tax >= 1) return {error:'Enter a tax set-aside from 0% to below 100%.'};
  if (sessions <= 0) return {error:'Enter at least one session per year.'};
  const salaryBeforeTax = salary / (1 - tax);
  const annualNeed = overhead + salaryBeforeTax;
  const codbPerSession = overhead / sessions;
  const minimumPrice = annualNeed / sessions + direct;
  const annualRevenue = minimumPrice * sessions;
  const totalHours = hours * sessions;
  return {
    salaryBeforeTax, annualNeed, codbPerSession, minimumPrice: ceilCents(minimumPrice), exactMinimum: minimumPrice,
    annualRevenue, perHour: totalHours > 0 ? annualNeed / totalHours : null, totalHours,
    sessionsPerWeek: sessions / 52,
  };
}

// TikTok Shop US: referral fee on item price after seller discount plus buyer-paid shipping (tax excluded).
// Affiliate commission is modeled on item price after seller discount.
// TikTok Shop UK uses the same base for its commission fee, which already includes VAT on the fee. A VAT-registered
// seller also owes HMRC the VAT inside the price the buyer pays: revenue × rate ÷ (1 + rate).
export function tiktokShop(input) {
  const price = num(input.price), shipping = num(input.shipping), discount = num(input.discount);
  const rate = num(input.referralRate) / 100, affiliate = num(input.affiliateRate) / 100;
  const region = input.region === 'uk' ? 'uk' : 'us', vatRate = region === 'uk' ? num(input.vatRate) / 100 : 0;
  const cost = num(input.itemCost), label = num(input.label), packaging = num(input.packaging), other = num(input.other), goal = num(input.goal);
  if (bad(vatRate) || vatRate < 0) return {error:'Choose a VAT rate.'};
  if (bad(price, shipping, discount, rate, affiliate, cost, label, packaging, other, goal) || [price, shipping, discount, rate, affiliate, cost, label, packaging, other, goal].some(v => v < 0)) return {error:'Enter zero or more in every field.'};
  if (discount > price) return {error:'The seller discount cannot be larger than the item price.'};
  const vatShare = vatRate / (1 + vatRate);
  if (rate + affiliate + vatShare >= 1) return {error:'Fee, affiliate and VAT rates together must stay below 100%.'};
  const net = price - discount;
  const revenue = net + shipping;
  const referralFee = rate * revenue;
  const commission = affiliate * net;
  const fees = referralFee + commission;
  const costs = cost + label + packaging + other;
  const vat = vatShare * revenue;
  const profit = revenue - fees - vat - costs;
  // Solve item price p (same discount and shipping) for profit = target.
  const solve = target => {
    const p = (target + costs + discount * (1 - rate - affiliate - vatShare) - shipping * (1 - rate - vatShare)) / (1 - rate - affiliate - vatShare);
    return ceilCents(Math.max(p, discount));
  };
  return {
    region, vat, net, revenue, referralFee, commission, fees, costs, profit, payout: revenue - fees,
    margin: revenue > 0 ? profit / revenue : null,
    breakEven: solve(0), targetPrice: solve(goal),
  };
}

// Shopify US plans: published online card rates and third-party provider fees (shopify.com/pricing, Dec 2026).
export const shopifyPlans = {
  basic: {label:'Basic', monthly:39, yearly:29, card:2.9, premium:3.5, intl:1, fixed:0.30, thirdParty:2},
  grow: {label:'Grow', monthly:105, yearly:79, card:2.7, premium:3.3, intl:1, fixed:0.30, thirdParty:1},
  advanced: {label:'Advanced', monthly:399, yearly:299, card:2.5, premium:3.1, intl:1, fixed:0.30, thirdParty:0.6},
};

export function shopifyProfit(input) {
  const result = shopifyPlanProfit(input);
  if (result.error) return result;
  const orders = num(input.orders);
  const plans = Object.keys(shopifyPlans).map(key => {
    const profit = shopifyPlanProfit({...input, plan:key}).profit;
    return {key, label:shopifyPlans[key].label, profit, monthly: profit * orders};
  });
  return {...result, orders, plans, bestPlan: plans.reduce((best, row) => row.profit > best.profit + 1e-9 ? row : best).label};
}

function shopifyPlanProfit(input) {
  const plan = shopifyPlans[input.plan] || shopifyPlans.basic;
  const price = num(input.price), shipping = num(input.shipping), tax = num(input.taxRate) / 100;
  const cost = num(input.itemCost), postage = num(input.postage), packaging = num(input.packaging), ads = num(input.adCost), other = num(input.other);
  const orders = num(input.orders), goal = num(input.goal);
  const gatewayRate = num(input.gatewayRate) / 100, gatewayFixed = num(input.gatewayFixed);
  const values = [price, shipping, tax, cost, postage, packaging, ads, other, orders, goal];
  if (bad(...values) || values.some(v => v < 0)) return {error:'Enter zero or more in every field.'};
  const payment = input.payment || 'domestic';
  if (payment === 'thirdParty' && (bad(gatewayRate, gatewayFixed) || gatewayRate < 0 || gatewayFixed < 0)) return {error:'Enter your payment provider rate and fixed fee, or zero.'};
  const pct = payment === 'thirdParty' ? gatewayRate + plan.thirdParty / 100 : (payment === 'premium' ? plan.premium : plan.card + (payment === 'international' ? plan.intl : 0)) / 100;
  const fixed = payment === 'thirdParty' ? gatewayFixed : plan.fixed;
  if (pct * (1 + tax) >= 1) return {error:'The payment rate is too high to calculate a price.'};
  const planPerOrder = orders > 0 ? (input.billing === 'yearly' ? plan.yearly : plan.monthly) / orders : 0;
  const revenue = price + shipping;
  const checkout = revenue * (1 + tax);
  const processing = payment === 'thirdParty' ? gatewayRate * checkout + gatewayFixed : pct * checkout + fixed;
  const transactionFee = payment === 'thirdParty' ? plan.thirdParty / 100 * checkout : 0;
  const costs = cost + postage + packaging + ads + other + planPerOrder;
  const fees = processing + transactionFee;
  const profit = revenue - fees - costs;
  const solve = target => ceilCents(Math.max(0, (target + costs + fixed + shipping * (pct * (1 + tax) - 1)) / (1 - pct * (1 + tax))));
  return {
    plan, revenue, checkout, tax: checkout - revenue, processing, transactionFee, fees, planPerOrder, costs, profit,
    payout: checkout - fees, margin: revenue > 0 ? profit / revenue : null, feeShare: revenue > 0 ? fees / revenue : null,
    breakEven: solve(0), targetPrice: solve(goal),
  };
}

// Sales-mix break-even: weighted average contribution per unit across the planned mix.
export function salesMix(input) {
  const fixed = num(input.fixedCosts);
  if (bad(fixed) || fixed < 0) return {error:'Enter monthly fixed costs of zero or more.'};
  const rows = (input.products || []).filter(row => String(row.name || '').trim() || num(row.mix) > 0);
  if (!rows.length) return {error:'Add at least one product with a sales-mix share.'};
  const parsed = rows.map(row => ({name: String(row.name || 'Product').trim() || 'Product', price: num(row.price), variable: num(row.variableCost), mix: num(row.mix)}));
  if (parsed.some(row => bad(row.price, row.variable, row.mix) || row.price < 0 || row.variable < 0 || row.mix < 0)) return {error:'Enter zero or more for each price, variable cost and mix share.'};
  const mixTotal = parsed.reduce((sum, row) => sum + row.mix, 0);
  if (mixTotal <= 0) return {error:'Enter a sales-mix share above zero for at least one product.'};
  const products = parsed.map(row => ({...row, share: row.mix / mixTotal, contribution: row.price - row.variable}));
  const weightedContribution = products.reduce((sum, row) => sum + row.share * row.contribution, 0);
  const weightedPrice = products.reduce((sum, row) => sum + row.share * row.price, 0);
  if (weightedContribution <= 0) return {error:'The weighted contribution is zero or negative, so no sales volume can cover fixed costs. Raise prices or lower variable costs.', products, weightedContribution, mixTotal};
  const exactUnits = fixed / weightedContribution;
  const lines = products.map(row => {
    const units = exactUnits * row.share;
    return {...row, exactUnits: units, units: Math.ceil(units - 1e-9), sales: units * row.price};
  });
  const roundedContribution = lines.reduce((sum, row) => sum + row.units * row.contribution, 0);
  return {
    products: lines, weightedContribution, weightedPrice, ratio: weightedPrice > 0 ? weightedContribution / weightedPrice : null,
    exactUnits, totalUnits: lines.reduce((sum, row) => sum + row.units, 0), breakEvenSales: exactUnits * weightedPrice,
    roundedContribution, roundedSurplus: roundedContribution - fixed, mixTotal,
  };
}

// Payback period: years until cumulative cash inflow repays the investment, with an optional discounted view.
export function paybackPeriod(input) {
  if (input.mode === 'compare') return comparePayback(input);
  const investment = num(input.investment), rate = num(input.discountRate) / 100;
  if (bad(investment, rate) || investment <= 0) return {error:'Enter an initial investment above zero.'};
  if (rate < 0) return {error:'Enter a discount rate of zero or more.'};
  let flows;
  if (input.mode === 'even') {
    const annual = num(input.annualCash), years = Math.round(num(input.years));
    if (bad(annual, years) || annual < 0 || years < 1 || years > 50) return {error:'Enter yearly cash inflow of zero or more and 1 to 50 years.'};
    flows = Array.from({length: years}, () => annual);
  } else {
    flows = (input.flows || []).map(num).filter(value => Number.isFinite(value));
    if (!flows.length) return {error:'Enter at least one year of cash inflow.'};
  }
  const find = discounted => {
    let cumulative = 0;
    const rows = flows.map((flow, index) => {
      const value = discounted ? flow / Math.pow(1 + rate, index + 1) : flow;
      const before = cumulative;
      cumulative += value;
      return {year: index + 1, flow, value, before, cumulative};
    });
    const hit = rows.find(row => row.cumulative >= investment - 1e-9 && row.value > 0);
    const years = hit ? hit.year - 1 + (investment - hit.before) / hit.value : null;
    return {rows, years, total: cumulative};
  };
  const simple = find(false), discounted = find(true);
  const fullTotal = flows.reduce((sum, flow) => sum + flow, 0);
  return {
    flows, simple: simple.years, discounted: discounted.years, rows: simple.rows.map((row, i) => ({...row, discountedValue: discounted.rows[i].value, discountedCumulative: discounted.rows[i].cumulative})),
    totalInflow: fullTotal, netAfterPeriod: fullTotal - investment, npv: discounted.total - investment,
  };
}

// Up to three projects side by side. Each one is solved with the same uneven cash flow method.
function comparePayback(input) {
  const projects = (input.projects || [])
    .map((project, index) => ({name: String(project.name || '').trim() || `Project ${index + 1}`, investment: project.investment, flows: project.flows}))
    .filter(project => num(project.investment) > 0 || project.flows.some(flow => num(flow) > 0))
    .map(project => ({name: project.name, investment: num(project.investment), ...paybackPeriod({mode: 'uneven', investment: project.investment, flows: project.flows.map(flow => flow === '' ? '0' : flow), discountRate: input.discountRate})}));
  if (!projects.length) return {error: 'Enter the cost and yearly cash of at least one project.'};
  const wrong = projects.find(project => project.error);
  if (wrong) return {error: `${wrong.name}: ${wrong.error}`};
  const best = (key, lower) => projects.filter(project => project[key] !== null).sort((a, b) => lower ? a[key] - b[key] : b[key] - a[key])[0] || null;
  return {compare: projects, fastest: best('simple', true), highestNpv: best('npv', false)};
}

export const yearsAndMonths = years => {
  if (years === null || !Number.isFinite(years)) return 'Not repaid within the cash flows entered';
  let whole = Math.floor(years + 1e-9), months = Math.ceil((years - whole) * 12 - 1e-9);
  if (months === 12) { whole += 1; months = 0; }
  const y = `${whole} year${whole === 1 ? '' : 's'}`;
  return months ? `${y} ${months} month${months === 1 ? '' : 's'}` : y;
};
