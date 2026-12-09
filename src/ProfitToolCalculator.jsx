import React, {useMemo, useState} from 'react';
import './marketplace-tool.css';
import './profit-tools.css';
import {dateLabel} from './authorityResources.js';
import FreeToolGuide from './FreeToolGuide.jsx';
import {responsiveFeatureProps} from './responsiveFeatureImages.js';
import {contributionMargin, markupMargin, marginToMarkup, markupToMargin, paybackPeriod, photographyCodb, salesMix, shopifyPlans, shopifyProfit, tiktokShop, yearsAndMonths} from './profitToolsEngine.js';

const usd = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});
const money = value => value === null || value === undefined || !Number.isFinite(value) ? '—' : usd.format(value);
const pct = (value, digits = 1) => value === null || value === undefined || !Number.isFinite(value) ? '—' : (value * 100).toFixed(digits) + '%';
const count = value => new Intl.NumberFormat('en-US', {maximumFractionDigits:0}).format(value);

export const profitToolDefaults = {
  contribution: {price:'50', variableCost:'30', units:'400', fixedCosts:'6000'},
  markup: {mode:'markup', cost:'40', markup:'50', margin:'40', price:'55'},
  codb: {overhead:'18000', salary:'50000', taxRate:'25', sessions:'100', directCost:'60', hoursPerSession:'8'},
  tiktok: {price:'30', shipping:'0', discount:'0', referralRate:'6', affiliateRate:'15', itemCost:'9', label:'5', packaging:'1', other:'0', goal:'10'},
  shopify: {plan:'basic', billing:'monthly', payment:'domestic', gatewayRate:'3.49', gatewayFixed:'0.49', price:'60', shipping:'5', taxRate:'0', itemCost:'22', postage:'7', packaging:'1.5', adCost:'12', other:'0', orders:'200', goal:'15'},
  salesMix: {fixedCosts:'9000', products:[
    {name:'Coffee', price:'5', variableCost:'1.5', mix:'60'},
    {name:'Sandwich', price:'9', variableCost:'4', mix:'30'},
    {name:'Cake', price:'6', variableCost:'2', mix:'10'},
    {name:'', price:'', variableCost:'', mix:''},
    {name:'', price:'', variableCost:'', mix:''},
  ]},
  payback: {mode:'even', investment:'50000', annualCash:'15000', years:'6', discountRate:'8', flows:['10000','15000','20000','20000','20000','','','','','']},
};

const calculators = {contribution:contributionMargin, markup:markupMargin, codb:photographyCodb, tiktok:tiktokShop, shopify:shopifyProfit, salesMix, payback:paybackPeriod};
const panelTitles = {
  contribution:['Your product','Contribution margin'], markup:['Your cost and price','Price, markup and margin'],
  codb:['Your yearly numbers','Your cost of doing business'], tiktok:['Your TikTok Shop order','Fees and profit per order'],
  shopify:['Your Shopify order','Fees and profit per order'], salesMix:['Your products and sales mix','Break-even by product'],
  payback:['Your investment','Payback period'],
};

function Field({id, label, help, value, onChange, step = '0.01', min = '0'}) {
  return <label className="tool-field" htmlFor={id}>
    <span>{label}</span>
    <input id={id} type="number" inputMode="decimal" min={min} step={step} value={value} onChange={event => onChange(event.target.value)} aria-describedby={help ? id + '-help' : undefined}/>
    {help && <small id={id + '-help'}>{help}</small>}
  </label>;
}

function Results({rows}) {
  return <dl aria-live="polite" aria-atomic="true">{rows.map(([label, value]) => <React.Fragment key={label}><dt>{label}</dt><dd><strong>{value}</strong></dd></React.Fragment>)}</dl>;
}

function Breakdown({caption, rows}) {
  return <div className="tool-table-wrap"><table><caption>{caption}</caption><thead><tr><th scope="col">Line</th><th scope="col">Amount</th></tr></thead><tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>;
}

function ContributionInputs({values, set}) {
  return <div className="tool-inputs">
    <Field id="cm-price" label="Selling price per unit ($)" help="What the customer pays for one unit, after any usual discount." value={values.price} onChange={v => set('price', v)}/>
    <Field id="cm-variable" label="Variable cost per unit ($)" help="Materials, packaging, payment fees, commission and other costs for one unit." value={values.variableCost} onChange={v => set('variableCost', v)}/>
    <Field id="cm-units" label="Units sold in the period" help="Use the same period as fixed costs, such as one month." step="1" value={values.units} onChange={v => set('units', v)}/>
    <Field id="cm-fixed" label="Fixed costs for the period ($)" help="Rent, salaries, software and other costs that do not change with each sale." value={values.fixedCosts} onChange={v => set('fixedCosts', v)}/>
  </div>;
}

function ContributionResults({r}) {
  return <>
    <Results rows={[['Contribution margin per unit', money(r.perUnit)], ['Contribution margin ratio', pct(r.ratio)], ['Total contribution margin', money(r.total)], ['Operating profit after fixed costs', money(r.profit)]]}/>
    {r.perUnit > 0
      ? <p className="profit-tool-note">You break even at <strong>{count(r.breakEvenUnits)} units</strong>, or {money(r.breakEvenSales)} of sales. Each extra unit adds {money(r.perUnit)} of profit.</p>
      : <p className="profit-tool-note" role="status">Your price does not cover the variable cost, so each sale loses money before fixed costs. Raise the price or lower the variable cost.</p>}
    <Breakdown caption="Income statement for the units entered" rows={[['Sales', money(r.revenue)], ['Variable costs', money(r.variableTotal)], ['Contribution margin', money(r.total)], ['Operating profit', money(r.profit)]]}/>
  </>;
}

function MarkupInputs({values, set}) {
  return <>
    <label className="tool-field" htmlFor="mk-mode"><span>What do you know?</span>
      <select id="mk-mode" value={values.mode} onChange={event => set('mode', event.target.value)}>
        <option value="markup">Cost and markup %</option>
        <option value="margin">Cost and target margin %</option>
        <option value="price">Cost and selling price</option>
      </select>
    </label>
    <div className="tool-inputs">
      <Field id="mk-cost" label="Cost per unit ($)" help="Everything you pay for one unit: product, freight, packaging, fees." value={values.cost} onChange={v => set('cost', v)}/>
      {values.mode === 'markup' && <Field id="mk-markup" label="Markup (%)" help="Profit as a percentage of cost." value={values.markup} onChange={v => set('markup', v)}/>}
      {values.mode === 'margin' && <Field id="mk-margin" label="Target margin (%)" help="Profit as a percentage of the selling price. Must be below 100%." value={values.margin} onChange={v => set('margin', v)}/>}
      {values.mode === 'price' && <Field id="mk-price" label="Selling price ($)" help="The price the customer pays for one unit." value={values.price} onChange={v => set('price', v)}/>}
    </div>
  </>;
}

function MarkupResults({r}) {
  return <>
    <Results rows={[['Selling price', money(r.price)], ['Profit per unit', money(r.profit)], ['Markup (on cost)', pct(r.markup)], ['Margin (on price)', pct(r.margin)]]}/>
    <p className="profit-tool-note">A {pct(r.markup)} markup and a {pct(r.margin)} margin describe the same {money(r.profit)} profit. Markup divides it by cost; margin divides it by price.</p>
    <Breakdown caption="Quick conversions" rows={[[`Margin of a ${pct(r.markup)} markup`, pct(markupToMargin(r.markup))], [`Markup needed for a ${pct(r.margin)} margin`, pct(marginToMarkup(r.margin))]]}/>
  </>;
}

function CodbInputs({values, set}) {
  return <div className="tool-inputs">
    <Field id="codb-overhead" label="Yearly business costs ($)" help="Gear replacement, software, insurance, website, marketing, rent, accounting." value={values.overhead} onChange={v => set('overhead', v)}/>
    <Field id="codb-salary" label="Yearly take-home salary goal ($)" help="What you want to pay yourself after tax." value={values.salary} onChange={v => set('salary', v)}/>
    <Field id="codb-tax" label="Tax set-aside (%)" help="A planning percentage for income and self-employment tax." value={values.taxRate} onChange={v => set('taxRate', v)}/>
    <Field id="codb-sessions" label="Sessions per year" help="A realistic number you can book and deliver." step="1" value={values.sessions} onChange={v => set('sessions', v)}/>
    <Field id="codb-direct" label="Direct cost per session ($)" help="Prints, second shooter, travel, outsourced editing, card fees." value={values.directCost} onChange={v => set('directCost', v)}/>
    <Field id="codb-hours" label="Hours per session" help="Shooting, editing, emails, delivery and travel together." step="0.5" value={values.hoursPerSession} onChange={v => set('hoursPerSession', v)}/>
  </div>;
}

function CodbResults({r}) {
  return <>
    <Results rows={[['Cost of doing business per session', money(r.codbPerSession)], ['Minimum price per session', money(r.minimumPrice)], ['Needed per working hour', r.perHour === null ? 'Add hours per session' : money(r.perHour)], ['Sessions per week (52 weeks)', r.sessionsPerWeek.toFixed(1)]]}/>
    <p className="profit-tool-note">Charge at least <strong>{money(r.minimumPrice)}</strong> per session to cover your costs and pay yourself the salary you entered. Anything above that is extra profit or room for discounts.</p>
    <Breakdown caption="Where the minimum price comes from" rows={[['Yearly business costs', money(r.annualNeed - r.salaryBeforeTax)], ['Salary before tax', money(r.salaryBeforeTax)], ['Total to earn before direct costs', money(r.annualNeed)], ['Yearly sales at the minimum price', money(r.annualRevenue)], ['Working hours per year', count(r.totalHours)]]}/>
  </>;
}

function TiktokInputs({values, set}) {
  return <>
    <div className="tool-inputs">
      <Field id="tt-price" label="Item price ($)" help="Your listed price before any seller discount." value={values.price} onChange={v => set('price', v)}/>
      <Field id="tt-discount" label="Seller discount ($)" help="Discount you fund. Leave platform-funded vouchers out." value={values.discount} onChange={v => set('discount', v)}/>
      <Field id="tt-shipping" label="Shipping the buyer pays ($)" help="Use 0 for free shipping." value={values.shipping} onChange={v => set('shipping', v)}/>
      <label className="tool-field" htmlFor="tt-rate"><span>Referral fee rate</span>
        <select id="tt-rate" value={values.referralRate} onChange={event => set('referralRate', event.target.value)}>
          <option value="6">6% · most categories</option>
          <option value="5">5% · selected jewelry and pre-owned</option>
        </select>
        <small>Check your category in Seller Center.</small>
      </label>
      <Field id="tt-affiliate" label="Creator commission (%)" help="Use 0 for orders without an affiliate creator." value={values.affiliateRate} onChange={v => set('affiliateRate', v)}/>
    </div>
    <h3>Your costs per order</h3>
    <div className="tool-inputs">
      <Field id="tt-cost" label="Product cost ($)" help="What one item costs you, including inbound freight." value={values.itemCost} onChange={v => set('itemCost', v)}/>
      <Field id="tt-label" label="Shipping label you pay ($)" value={values.label} onChange={v => set('label', v)}/>
      <Field id="tt-packaging" label="Packaging ($)" value={values.packaging} onChange={v => set('packaging', v)}/>
      <Field id="tt-other" label="Other cost per order ($)" help="Average refund loss, samples or ads per order." value={values.other} onChange={v => set('other', v)}/>
      <Field id="tt-goal" label="Target profit per order ($)" value={values.goal} onChange={v => set('goal', v)}/>
    </div>
  </>;
}

function TiktokResults({r}) {
  return <>
    <Results rows={[['Profit per order', money(r.profit)], ['Profit margin', pct(r.margin)], ['Break-even item price', money(r.breakEven)], ['Item price for your target profit', money(r.targetPrice)]]}/>
    <Breakdown caption="Order breakdown" rows={[['Item price after seller discount', money(r.net)], ['Order revenue (item + buyer shipping)', money(r.revenue)], ['Referral fee', money(r.referralFee)], ['Creator commission', money(r.commission)], ['Total TikTok Shop fees', money(r.fees)], ['Payout before your costs', money(r.payout)], ['Your costs', money(r.costs)]]}/>
    {r.commission > 0 && <p className="profit-tool-note">Without the creator commission, this order would leave {money(r.profit + r.commission)}.</p>}
  </>;
}

function ShopifyInputs({values, set}) {
  return <>
    <div className="tool-inputs">
      <label className="tool-field" htmlFor="sh-plan"><span>Shopify plan</span>
        <select id="sh-plan" value={values.plan} onChange={event => set('plan', event.target.value)}>
          {Object.entries(shopifyPlans).map(([key, plan]) => <option key={key} value={key}>{plan.label} · {plan.card}% + 30¢</option>)}
        </select>
      </label>
      <label className="tool-field" htmlFor="sh-billing"><span>Plan billing</span>
        <select id="sh-billing" value={values.billing} onChange={event => set('billing', event.target.value)}>
          <option value="monthly">Paid monthly</option>
          <option value="yearly">Paid yearly</option>
        </select>
      </label>
      <label className="tool-field" htmlFor="sh-payment"><span>How the customer pays</span>
        <select id="sh-payment" value={values.payment} onChange={event => set('payment', event.target.value)}>
          <option value="domestic">Shopify Payments · US card</option>
          <option value="international">Shopify Payments · international card (+1%)</option>
          <option value="thirdParty">Third-party payment provider</option>
        </select>
      </label>
      {values.payment === 'thirdParty' && <>
        <Field id="sh-gateway-rate" label="Provider rate (%)" help="Your payment provider’s percentage fee." value={values.gatewayRate} onChange={v => set('gatewayRate', v)}/>
        <Field id="sh-gateway-fixed" label="Provider fixed fee ($)" value={values.gatewayFixed} onChange={v => set('gatewayFixed', v)}/>
      </>}
    </div>
    <h3>The order</h3>
    <div className="tool-inputs">
      <Field id="sh-price" label="Product price ($)" value={values.price} onChange={v => set('price', v)}/>
      <Field id="sh-shipping" label="Shipping charged ($)" help="Use 0 for free shipping." value={values.shipping} onChange={v => set('shipping', v)}/>
      <Field id="sh-tax" label="Sales tax rate (%)" help="Card fees apply to the full amount charged. Tax is not your revenue." value={values.taxRate} onChange={v => set('taxRate', v)}/>
      <Field id="sh-orders" label="Orders per month" help="Used to spread the plan price across orders." step="1" value={values.orders} onChange={v => set('orders', v)}/>
    </div>
    <h3>Your costs per order</h3>
    <div className="tool-inputs">
      <Field id="sh-cost" label="Product cost ($)" value={values.itemCost} onChange={v => set('itemCost', v)}/>
      <Field id="sh-postage" label="Postage you pay ($)" value={values.postage} onChange={v => set('postage', v)}/>
      <Field id="sh-packaging" label="Packaging ($)" value={values.packaging} onChange={v => set('packaging', v)}/>
      <Field id="sh-ads" label="Ad cost per order ($)" help="Ad spend ÷ orders." value={values.adCost} onChange={v => set('adCost', v)}/>
      <Field id="sh-other" label="Apps and other cost per order ($)" value={values.other} onChange={v => set('other', v)}/>
      <Field id="sh-goal" label="Target profit per order ($)" value={values.goal} onChange={v => set('goal', v)}/>
    </div>
  </>;
}

function ShopifyResults({r}) {
  return <>
    <Results rows={[['Profit per order', money(r.profit)], ['Profit margin', pct(r.margin)], ['Break-even product price', money(r.breakEven)], ['Product price for your target profit', money(r.targetPrice)]]}/>
    <Breakdown caption="Order breakdown" rows={[['Order revenue (product + shipping)', money(r.revenue)], ['Sales tax collected (passed on)', money(r.tax)], ['Payment processing fee', money(r.processing)], ['Shopify third-party transaction fee', money(r.transactionFee)], ['Plan cost per order', money(r.planPerOrder)], ['All costs per order (incl. plan)', money(r.costs)], ['Payment fees as % of revenue', pct(r.feeShare, 2)]]}/>
  </>;
}

function SalesMixInputs({values, setValues}) {
  const setRow = (index, key, value) => setValues(previous => ({...previous, products: previous.products.map((row, i) => i === index ? {...row, [key]: value} : row)}));
  return <>
    <Field id="mix-fixed" label="Fixed costs for the period ($)" help="Rent, salaries, insurance, software for one month." value={values.fixedCosts} onChange={v => setValues(previous => ({...previous, fixedCosts: v}))}/>
    <div className="profit-mix-rows" role="group" aria-label="Products">
      {values.products.map((row, index) => <fieldset key={index} className="profit-mix-row">
        <legend>Product {index + 1}</legend>
        <label className="tool-field" htmlFor={`mix-name-${index}`}><span>Name</span><input id={`mix-name-${index}`} type="text" value={row.name} onChange={event => setRow(index, 'name', event.target.value)}/></label>
        <Field id={`mix-price-${index}`} label="Price ($)" value={row.price} onChange={v => setRow(index, 'price', v)}/>
        <Field id={`mix-variable-${index}`} label="Variable cost ($)" value={row.variableCost} onChange={v => setRow(index, 'variableCost', v)}/>
        <Field id={`mix-share-${index}`} label="Share of sales (% or units)" value={row.mix} onChange={v => setRow(index, 'mix', v)}/>
      </fieldset>)}
    </div>
  </>;
}

function SalesMixResults({r}) {
  return <>
    <Results rows={[['Weighted contribution per unit', money(r.weightedContribution)], ['Weighted contribution ratio', pct(r.ratio)], ['Total break-even units', count(Math.ceil(r.exactUnits - 1e-9))], ['Break-even sales', money(r.breakEvenSales)]]}/>
    <div className="tool-table-wrap"><table>
      <caption>Break-even units for each product</caption>
      <thead><tr><th scope="col">Product</th><th scope="col">Contribution</th><th scope="col">Share</th><th scope="col">Units</th></tr></thead>
      <tbody>{r.products.map((row, index) => <tr key={index}><th scope="row">{row.name}</th><td>{money(row.contribution)}</td><td>{pct(row.share)}</td><td>{count(row.units)}</td></tr>)}</tbody>
    </table></div>
    {Math.abs(r.mixTotal - 100) > 0.001 && <p className="profit-tool-note">Your shares add up to {count(r.mixTotal)}, so they were converted to percentages of that total.</p>}
    <p className="profit-tool-note">Units for each product are rounded up, so selling these amounts leaves {money(r.roundedSurplus)} above fixed costs.</p>
  </>;
}

function PaybackInputs({values, setValues}) {
  const set = (key, value) => setValues(previous => ({...previous, [key]: value}));
  const setFlow = (index, value) => setValues(previous => ({...previous, flows: previous.flows.map((flow, i) => i === index ? value : flow)}));
  return <>
    <div className="tool-inputs">
      <Field id="pb-investment" label="Initial investment ($)" help="Total cost paid at the start." value={values.investment} onChange={v => set('investment', v)}/>
      <Field id="pb-rate" label="Discount rate (%)" help="For discounted payback. Use your cost of borrowing or required return." value={values.discountRate} onChange={v => set('discountRate', v)}/>
      <label className="tool-field" htmlFor="pb-mode"><span>Yearly cash inflow</span>
        <select id="pb-mode" value={values.mode} onChange={event => set('mode', event.target.value)}>
          <option value="even">Same every year</option>
          <option value="uneven">Different each year</option>
        </select>
      </label>
    </div>
    {values.mode === 'even'
      ? <div className="tool-inputs">
          <Field id="pb-annual" label="Cash inflow per year ($)" help="Extra cash in or savings, after running costs." value={values.annualCash} onChange={v => set('annualCash', v)}/>
          <Field id="pb-years" label="Number of years" step="1" min="1" value={values.years} onChange={v => set('years', v)}/>
        </div>
      : <div className="tool-inputs profit-flow-grid">{values.flows.map((flow, index) => <Field key={index} id={`pb-flow-${index}`} label={`Year ${index + 1} ($)`} value={flow} onChange={v => setFlow(index, v)}/>)}</div>}
  </>;
}

function PaybackResults({r}) {
  return <>
    <Results rows={[['Payback period', yearsAndMonths(r.simple)], ['Payback in years', r.simple === null ? '—' : r.simple.toFixed(2)], ['Discounted payback period', yearsAndMonths(r.discounted)], ['Net present value', money(r.npv)]]}/>
    <div className="tool-table-wrap"><table>
      <caption>Year-by-year cash</caption>
      <thead><tr><th scope="col">Year</th><th scope="col">Cash inflow</th><th scope="col">Cumulative</th><th scope="col">Discounted cumulative</th></tr></thead>
      <tbody>{r.rows.map(row => <tr key={row.year}><th scope="row">{row.year}</th><td>{money(row.flow)}</td><td>{money(row.cumulative)}</td><td>{money(row.discountedCumulative)}</td></tr>)}</tbody>
    </table></div>
    <p className="profit-tool-note">Over the years entered, the investment returns {money(r.totalInflow)} in total, {money(r.netAfterPeriod)} more than it cost before discounting.</p>
  </>;
}

const inputs = {contribution:ContributionInputs, markup:MarkupInputs, codb:CodbInputs, tiktok:TiktokInputs, shopify:ShopifyInputs};
const results = {contribution:ContributionResults, markup:MarkupResults, codb:CodbResults, tiktok:TiktokResults, shopify:ShopifyResults, salesMix:SalesMixResults, payback:PaybackResults};

export default function ProfitToolCalculator({tool, slug}) {
  const kind = tool.kind;
  const [values, setValues] = useState(profitToolDefaults[kind]);
  const result = useMemo(() => calculators[kind](values), [kind, values]);
  const set = (key, value) => setValues(previous => ({...previous, [key]: value}));
  const Inputs = inputs[kind];
  const Output = results[kind];
  const [inputTitle, resultTitle] = panelTitles[kind];
  return <div className="free-tool-page marketplace-tool profit-tool" style={tool.theme}>
    <div className="tool-wrap">
      <nav className="tool-breadcrumb" aria-label="Breadcrumb"><a href="/tools/">Free business calculators</a></nav>
      <div className="tool-hero">
        <h1>{tool.name}</h1>
        <p>By <a href="/founder/">Anis Ul Haq</a> · Published by <a href="/about-us/">MyBreakeven</a> · <time dateTime={tool.reviewed}>Updated {dateLabel(tool.reviewed)}</time></p>
        <p>{tool.intro}</p>
        <div className="profit-tool-answer" id="quick-answer"><h2>Quick answer</h2><p>{tool.answer}</p></div>
        <p><a href="#profit-tool-inputs">Enter your numbers</a> · <a href={`#${tool.sections[0].id}`}>Formula</a> · <a href="#faqs">FAQs</a></p>
      </div>
      <div className="tool-workspace" id="profit-tool-inputs">
        <section className="tool-panel" aria-labelledby="profit-tool-input-title">
          <h2 id="profit-tool-input-title">{inputTitle}</h2>
          {kind === 'salesMix' || kind === 'payback' ? React.createElement(kind === 'salesMix' ? SalesMixInputs : PaybackInputs, {values, setValues}) : <Inputs values={values} set={set}/>}
          <button type="button" onClick={() => setValues(profitToolDefaults[kind])}>Reset example</button>
        </section>
        <section className="tool-panel" aria-labelledby="profit-tool-result-title">
          <h2 id="profit-tool-result-title">{resultTitle}</h2>
          {result.error ? <p role="status">{result.error}</p> : <Output r={result}/>}
        </section>
      </div>
      <figure className="tool-image"><img {...responsiveFeatureProps(tool.image)} src={tool.image} width="1200" height="675" loading="lazy" decoding="async" alt={tool.alt}/></figure>
      <FreeToolGuide tool={tool} slug={slug} nextStep={tool.nextStep}/>
    </div>
  </div>;
}
