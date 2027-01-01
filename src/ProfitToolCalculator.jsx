import React, {useMemo, useState} from 'react';
import CalculatorAside from './CalculatorAside.jsx';
import './marketplace-tool.css';
import './profit-tools.css';
import {dateLabel} from './authorityResources.js';
import FreeToolGuide from './FreeToolGuide.jsx';
import {responsiveFeatureProps} from './responsiveFeatureImages.js';
import {contributionMargin, markupMargin, marginToMarkup, markupToMargin, paybackPeriod, photographyCodb, salesMix, shopifyPlans, shopifyProfit, tiktokShop, yearsAndMonths} from './profitToolsEngine.js';
import {carpetCleaningPrice, cleaningQuote} from './cleaningPriceEngine.js';
import {variableCost} from './variableCostEngine.js';
import {Breakdown, Field, Results, count, gbp, money, pct} from './profitToolParts.jsx';
import {nicheCalculators, nicheDefaults, nicheInputs, nichePanelTitles, nicheResults} from './nicheToolViews.jsx';
import {sellerMakerCalculators, sellerMakerDefaults, sellerMakerInputs, sellerMakerPanelTitles, sellerMakerResults} from './sellerMakerToolViews.jsx';
import {bidChartCateringCalculators, bidChartCateringDefaults, bidChartCateringInputs, bidChartCateringPanelTitles, bidChartCateringResults} from './bidChartCateringViews.jsx';
import {fixedProrationCalculators, fixedProrationDefaults, fixedProrationInputs, fixedProrationPanelTitles, fixedProrationResults} from './fixedProrationViews.jsx';
import {snowCalculators, snowDefaults, snowInputs, snowPanelTitles, snowResults} from './snowRemovalViews.jsx';
import {cateringFoodCalculators, cateringFoodDefaults, cateringFoodInputs, cateringFoodPanelTitles, cateringFoodResults} from './cateringFoodViews.jsx';
import {lawnAreaCalculators, lawnAreaDefaults, lawnAreaInputs, lawnAreaPanelTitles, lawnAreaResults} from './lawnAreaViews.jsx';
import {atmCrochetCalculators, atmCrochetDefaults, atmCrochetInputs, atmCrochetPanelTitles, atmCrochetResults} from './atmCrochetViews.jsx';

export const profitToolDefaults = {
  contribution: {mode:'unit', price:'50', variableCost:'30', units:'400', fixedCosts:'6000', sales:'20000', variableTotal:'12000', totalUnits:'400'},
  markup: {mode:'markup', cost:'40', markup:'50', margin:'40', price:'55'},
  codb: {overhead:'18000', salary:'50000', taxRate:'25', sessions:'100', directCost:'60', hoursPerSession:'8'},
  tiktok: {region:'us', price:'30', shipping:'0', discount:'0', referralRate:'6', affiliateRate:'15', itemCost:'9', label:'5', packaging:'1', other:'0', goal:'10'},
  shopify: {plan:'basic', billing:'monthly', payment:'domestic', gatewayRate:'3.49', gatewayFixed:'0.49', price:'60', shipping:'5', taxRate:'0', itemCost:'22', postage:'7', packaging:'1.5', adCost:'12', other:'0', orders:'200', goal:'15'},
  salesMix: {fixedCosts:'9000', products:[
    {name:'Coffee', price:'5', variableCost:'1.5', mix:'60'},
    {name:'Sandwich', price:'9', variableCost:'4', mix:'30'},
    {name:'Cake', price:'6', variableCost:'2', mix:'10'},
    {name:'', price:'', variableCost:'', mix:''},
    {name:'', price:'', variableCost:'', mix:''},
  ]},
  carpet: {method:'rooms', rugLength:'10', rugWidth:'8', rugPrice:'3', rugPickup:'35', rugMinimum:'75', rooms:'4', roomPrice:'50', sqft:'1000', sqftPrice:'0.30', steps:'13', stepPrice:'3', stains:'1', stainPrice:'30', protector:'0', upholstery:'0', upholsteryPrice:'65', minimum:'125', laborHours:'3', laborRate:'25', supplies:'30', overhead:'45'},
  cleaningQuote: {property:'house', sqft:'2000', sqftPerHour:'500', cleaners:'2', laborRate:'25', supplies:'10', travel:'10', overhead:'30', margin:'25', addOns:'0', visits:'2'},
  variableCost: {mode:'perUnit', units:'500', materials:'6', labor:'4', packaging:'1.50', other:'0.50', totalVariable:'6000', totalCost:'10000', fixedCosts:'4000'},
  payback: {mode:'even', investment:'50000', annualCash:'15000', years:'6', discountRate:'8', flows:['10000','15000','20000','20000','20000','','','','',''], projects:[
    {name:'New oven', investment:'20000', flows:['8000','8000','8000','8000','']},
    {name:'Delivery van', investment:'30000', flows:['5000','10000','15000','15000','15000']},
    {name:'Website', investment:'12000', flows:['3000','3000','3000','3000','3000']},
  ]},
  ...nicheDefaults,
  ...sellerMakerDefaults,
  ...bidChartCateringDefaults,
  ...fixedProrationDefaults,
  ...atmCrochetDefaults,
  ...snowDefaults,
  ...lawnAreaDefaults,
  ...cateringFoodDefaults,
};

const usdMoney = money;
const calculators = {contribution:contributionMargin, markup:markupMargin, codb:photographyCodb, tiktok:tiktokShop, shopify:shopifyProfit, salesMix, payback:paybackPeriod, carpet:carpetCleaningPrice, cleaningQuote, variableCost, ...nicheCalculators, ...sellerMakerCalculators, ...bidChartCateringCalculators, ...fixedProrationCalculators, ...atmCrochetCalculators, ...snowCalculators, ...lawnAreaCalculators, ...cateringFoodCalculators};
const panelTitles = {
  contribution:['Your product','Contribution margin'], markup:['Your cost and price','Price, markup and margin'],
  codb:['Your yearly numbers','Your cost of doing business'], tiktok:['Your TikTok Shop order','Fees and profit per order'],
  shopify:['Your Shopify order','Fees and profit per order'], salesMix:['Your products and sales mix','Break-even by product'],
  payback:['Your investment','Payback period'],
  carpet:['Your carpet or rug job','Your cleaning price'], cleaningQuote:['Your cleaning job','Your cleaning quote'],
  variableCost:['Your units and costs','Variable, fixed and total cost'],
  ...nichePanelTitles,
  ...sellerMakerPanelTitles,
  ...bidChartCateringPanelTitles,
  ...fixedProrationPanelTitles,
  ...atmCrochetPanelTitles,
  ...snowPanelTitles,
  ...lawnAreaPanelTitles,
  ...cateringFoodPanelTitles,
};
export const tiktokUkDefaults = {region:'uk', price:'30', shipping:'0', discount:'0', referralRate:'9', affiliateRate:'15', vatRate:'20', itemCost:'9', label:'4', packaging:'1', other:'0', goal:'10'};
export const officeQuoteDefaults = {property:'office', sqft:'5000', sqftPerHour:'2000', cleaners:'1', laborRate:'25', supplies:'10', travel:'10', overhead:'30', margin:'25', addOns:'0', visits:'4'};

function ContributionInputs({values, set}) {
  const mode = <label className="tool-field" htmlFor="cm-mode"><span>What do you know?</span>
    <select id="cm-mode" value={values.mode} onChange={event => set('mode', event.target.value)}>
      <option value="unit">Price and cost of one unit</option>
      <option value="totals">Total sales and total variable costs</option>
    </select>
  </label>;
  if (values.mode === 'totals') return <>{mode}<div className="tool-inputs">
    <Field id="cm-sales" label="Total sales for the period ($)" help="Sales after refunds and discounts." value={values.sales} onChange={v => set('sales', v)}/>
    <Field id="cm-variable-total" label="Total variable costs ($)" help="Materials, commissions, card fees, shipping and job labor for the same period." value={values.variableTotal} onChange={v => set('variableTotal', v)}/>
    <Field id="cm-fixed-total" label="Fixed costs for the period ($)" help="Rent, salaries, software and other costs that do not change with each sale." value={values.fixedCosts} onChange={v => set('fixedCosts', v)}/>
    <Field id="cm-total-units" label="Units sold (optional)" help="Leave empty if you sell many different things." step="1" value={values.totalUnits} onChange={v => set('totalUnits', v)}/>
  </div></>;
  return <>{mode}<div className="tool-inputs">
    <Field id="cm-price" label="Selling price per unit ($)" help="What the customer pays for one unit, after any usual discount." value={values.price} onChange={v => set('price', v)}/>
    <Field id="cm-variable" label="Variable cost per unit ($)" help="Materials, packaging, payment fees, commission and other costs for one unit." value={values.variableCost} onChange={v => set('variableCost', v)}/>
    <Field id="cm-units" label="Units sold in the period" help="Use the same period as fixed costs, such as one month." step="1" value={values.units} onChange={v => set('units', v)}/>
    <Field id="cm-fixed" label="Fixed costs for the period ($)" help="Rent, salaries, software and other costs that do not change with each sale." value={values.fixedCosts} onChange={v => set('fixedCosts', v)}/>
  </div></>;
}

function ContributionResults({r}) {
  return <>
    <Results rows={[['Contribution margin per unit', r.perUnit === null ? 'Enter units to see this' : money(r.perUnit)], ['Contribution margin ratio', pct(r.ratio)], ['Total contribution margin', money(r.total)], ['Operating profit after fixed costs', money(r.profit)]]}/>
    {r.totals && r.total > 0
      ? <p className="profit-tool-note">You break even at <strong>{money(r.breakEvenSales)} of sales</strong>{r.breakEvenUnits !== null && <>, or {count(r.breakEvenUnits)} units</>}. Each extra $1 of sales adds {money(r.ratio)} of profit.</p>
      : r.perUnit > 0
      ? <p className="profit-tool-note">You break even at <strong>{count(r.breakEvenUnits)} units</strong>, or {money(r.breakEvenSales)} of sales. Each extra unit adds {money(r.perUnit)} of profit.</p>
      : <p className="profit-tool-note" role="status">{r.totals ? 'Your sales do not cover the variable costs' : 'Your price does not cover the variable cost'}, so each sale loses money before fixed costs. Raise the price or lower the variable cost.</p>}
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

function TiktokInputs({values, setValues}) {
  const set = (key, value) => setValues(previous => ({...previous, [key]: value}));
  const uk = values.region === 'uk';
  const unit = uk ? '£' : '$';
  return <>
    <label className="tool-field" htmlFor="tt-region"><span>Where do you sell?</span>
      <select id="tt-region" value={values.region} onChange={event => setValues(event.target.value === 'uk' ? tiktokUkDefaults : profitToolDefaults.tiktok)}>
        <option value="us">TikTok Shop US ($)</option>
        <option value="uk">TikTok Shop UK (£, with VAT)</option>
      </select>
      <small>Changing this loads an example for that country.</small>
    </label>
    <div className="tool-inputs">
      <Field id="tt-price" label={`Item price (${unit})`} help="Your listed price before any seller discount." value={values.price} onChange={v => set('price', v)}/>
      <Field id="tt-discount" label={`Seller discount (${unit})`} help="Discount you fund. Leave platform-funded vouchers out." value={values.discount} onChange={v => set('discount', v)}/>
      <Field id="tt-shipping" label={`Shipping the buyer pays (${unit})`} help="Use 0 for free shipping." value={values.shipping} onChange={v => set('shipping', v)}/>
      <label className="tool-field" htmlFor="tt-rate"><span>{uk ? 'Commission fee rate' : 'Referral fee rate'}</span>
        <select id="tt-rate" value={values.referralRate} onChange={event => set('referralRate', event.target.value)}>
          {uk ? <><option value="9">9% · standard, VAT included</option>
          <option value="5">5% · selected electronics and beauty</option></> : <><option value="6">6% · most categories</option>
          <option value="5">5% · selected jewelry and pre-owned</option></>}
        </select>
        <small>Check your category in Seller Center.</small>
      </label>
      <Field id="tt-affiliate" label="Creator commission (%)" help="Use 0 for orders without an affiliate creator." value={values.affiliateRate} onChange={v => set('affiliateRate', v)}/>
      {uk && <label className="tool-field" htmlFor="tt-vat"><span>VAT in your price</span>
        <select id="tt-vat" value={values.vatRate} onChange={event => set('vatRate', event.target.value)}>
          <option value="0">None · not VAT registered, or zero-rated</option>
          <option value="5">5% · reduced rate</option>
          <option value="20">20% · standard rate</option>
        </select>
        <small>Only VAT-registered sellers charge VAT.</small>
      </label>}
    </div>
    <h3>Your costs per order</h3>
    <div className="tool-inputs">
      <Field id="tt-cost" label={`Product cost (${unit})`} help={uk ? 'Leave out VAT that you can claim back.' : 'What one item costs you, including inbound freight.'} value={values.itemCost} onChange={v => set('itemCost', v)}/>
      <Field id="tt-label" label={`Shipping label you pay (${unit})`} value={values.label} onChange={v => set('label', v)}/>
      <Field id="tt-packaging" label={`Packaging (${unit})`} value={values.packaging} onChange={v => set('packaging', v)}/>
      <Field id="tt-other" label={`Other cost per order (${unit})`} help="Average refund loss, samples or ads per order." value={values.other} onChange={v => set('other', v)}/>
      <Field id="tt-goal" label={`Target profit per order (${unit})`} value={values.goal} onChange={v => set('goal', v)}/>
    </div>
  </>;
}

function TiktokResults({r}) {
  const uk = r.region === 'uk';
  const money = uk ? gbp : usdMoney;
  return <>
    <Results rows={[['Profit per order', money(r.profit)], ['Profit margin', pct(r.margin)], ['Break-even item price', money(r.breakEven)], ['Item price for your target profit', money(r.targetPrice)]]}/>
    <Breakdown caption="Order breakdown" rows={[['Item price after seller discount', money(r.net)], ['Order revenue (item + buyer shipping)', money(r.revenue)], [uk ? 'TikTok commission fee' : 'Referral fee', money(r.referralFee)], ['Creator commission', money(r.commission)], ['Total TikTok Shop fees', money(r.fees)], ['Payout before your costs', money(r.payout)], ...(uk ? [['VAT to pay HMRC on the sale', money(r.vat)]] : []), ['Your costs', money(r.costs)]]}/>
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
          <option value="premium">Shopify Payments · US premium card</option>
          <option value="international">Shopify Payments · international card (+1%)</option>
          <option value="thirdParty">Third-party payment provider</option>
        </select>
        <small>Premium means US business cards and all US American Express cards.</small>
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
    <div className="tool-table-wrap"><table>
      <caption>Profit from the same order on each plan</caption>
      <thead><tr><th scope="col">Plan</th><th scope="col">Per order</th><th scope="col">Per month</th></tr></thead>
      <tbody>{r.plans.map(row => <tr key={row.key}><th scope="row">{row.label}</th><td>{money(row.profit)}</td><td>{money(row.monthly)}</td></tr>)}</tbody>
    </table></div>
    <p className="profit-tool-note">{r.orders > 0 ? <><strong>{r.bestPlan}</strong> leaves the most at {count(r.orders)} orders a month.</> : 'Enter your orders per month to include the plan price.'} This compares fees and plan price only, not plan features.</p>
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
  const setProject = (index, key, value) => setValues(previous => ({...previous, projects: previous.projects.map((project, i) => i === index ? {...project, [key]: value} : project)}));
  const mode = <label className="tool-field" htmlFor="pb-mode"><span>What do you want to do?</span>
    <select id="pb-mode" value={values.mode} onChange={event => set('mode', event.target.value)}>
      <option value="even">One project, same cash every year</option>
      <option value="uneven">One project, different cash each year</option>
      <option value="compare">Compare up to 3 projects</option>
    </select>
  </label>;
  if (values.mode === 'compare') return <>
    {mode}
    <Field id="pb-rate" label="Discount rate (%)" help="Use your cost of borrowing or required return." value={values.discountRate} onChange={v => set('discountRate', v)}/>
    <div className="profit-mix-rows" role="group" aria-label="Projects">
      {values.projects.map((project, index) => <fieldset key={index} className="profit-mix-row profit-project-row">
        <legend>Project {index + 1}</legend>
        <label className="tool-field" htmlFor={`pb-name-${index}`}><span>Name</span><input id={`pb-name-${index}`} type="text" value={project.name} onChange={event => setProject(index, 'name', event.target.value)}/></label>
        <Field id={`pb-cost-${index}`} label="Cost ($)" value={project.investment} onChange={v => setProject(index, 'investment', v)}/>
        {project.flows.map((flow, year) => <Field key={year} id={`pb-cash-${index}-${year}`} label={`Year ${year + 1} ($)`} value={flow} onChange={v => setProject(index, 'flows', project.flows.map((old, i) => i === year ? v : old))}/>)}
      </fieldset>)}
    </div>
  </>;
  return <>
    {mode}
    <div className="tool-inputs">
      <Field id="pb-investment" label="Initial investment ($)" help="Total cost paid at the start." value={values.investment} onChange={v => set('investment', v)}/>
      <Field id="pb-rate" label="Discount rate (%)" help="For discounted payback. Use your cost of borrowing or required return." value={values.discountRate} onChange={v => set('discountRate', v)}/>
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
  if (r.compare) return <>
    <Results rows={[['Fastest payback', r.fastest ? r.fastest.name : 'None is repaid'], ['Highest net present value', r.highestNpv.name]]}/>
    <div className="tool-table-wrap"><table>
      <caption>Payback period for each project</caption>
      <thead><tr><th scope="col">Project</th><th scope="col">Payback</th><th scope="col">Discounted</th><th scope="col">NPV</th></tr></thead>
      <tbody>{r.compare.map((project, index) => <tr key={index}><th scope="row">{project.name}</th><td>{project.simple === null ? 'Not repaid' : `${project.simple.toFixed(2)} years`}</td><td>{project.discounted === null ? 'Not repaid' : `${project.discounted.toFixed(2)} years`}</td><td>{money(project.npv)}</td></tr>)}</tbody>
    </table></div>
    <p className="profit-tool-note">{r.highestNpv.npv <= 0 ? 'No project earns your discount rate over the years entered.' : r.fastest && r.fastest !== r.highestNpv ? `${r.fastest.name} returns your cash first, but ${r.highestNpv.name} earns more over the years entered. Choose the first if cash is tight.` : `${r.highestNpv.name} is ahead on both speed and total value.`}</p>
  </>;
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

function CarpetInputs({values, set}) {
  const rug = values.method === 'rug';
  return <>
    <label className="tool-field" htmlFor="cc-method"><span>What are you pricing?</span>
      <select id="cc-method" value={values.method} onChange={event => set('method', event.target.value)}>
        <option value="rooms">Carpet, per room</option>
        <option value="sqft">Carpet, per square foot</option>
        <option value="rug">Area rug by size</option>
      </select>
    </label>
    <div className="tool-inputs">
      {values.method === 'rooms'
        ? <><Field id="cc-rooms" label="Number of rooms" help="Count a large or open-plan room as two." step="1" value={values.rooms} onChange={v => set('rooms', v)}/>
          <Field id="cc-room-price" label="Price per room ($)" help="Angi 2025: often $25–$75 a room." value={values.roomPrice} onChange={v => set('roomPrice', v)}/></>
        : rug
        ? <><Field id="cc-rug-length" label="Rug length (ft)" value={values.rugLength} onChange={v => set('rugLength', v)}/>
          <Field id="cc-rug-width" label="Rug width (ft)" value={values.rugWidth} onChange={v => set('rugWidth', v)}/>
          <Field id="cc-rug-price" label="Price per square foot ($)" help="HomeAdvisor 2026: synthetic $1–$4, wool $3–$8." value={values.rugPrice} onChange={v => set('rugPrice', v)}/>
          <Field id="cc-rug-pickup" label="Pickup and delivery ($)" help="Enter 0 if you clean at the customer’s home. HomeAdvisor 2026: $25–$50." value={values.rugPickup} onChange={v => set('rugPickup', v)}/></>
        : <><Field id="cc-sqft" label="Carpeted square feet" help="Length × width of each carpeted area, added together." step="1" value={values.sqft} onChange={v => set('sqft', v)}/>
          <Field id="cc-sqft-price" label="Price per square foot ($)" help="Angi 2025: about $0.20–$0.40." value={values.sqftPrice} onChange={v => set('sqftPrice', v)}/></>}
      {!rug && <><Field id="cc-steps" label="Stair steps" step="1" value={values.steps} onChange={v => set('steps', v)}/>
      <Field id="cc-step-price" label="Price per step ($)" help="Angi 2025: $2–$5 a step." value={values.stepPrice} onChange={v => set('stepPrice', v)}/></>}
      <Field id="cc-stains" label="Stain or pet spots to treat" step="1" value={values.stains} onChange={v => set('stains', v)}/>
      <Field id="cc-stain-price" label="Price per spot ($)" help="Angi 2025: $25–$40 a spot." value={values.stainPrice} onChange={v => set('stainPrice', v)}/>
      <Field id="cc-protector" label={rug ? 'Rug protector ($)' : 'Carpet protector ($)'} help={rug ? 'Enter 0 if not included.' : 'Enter 0 if not included. Angi 2025: $20–$40 a job.'} value={values.protector} onChange={v => set('protector', v)}/>
      {!rug && <><Field id="cc-upholstery" label="Upholstery pieces" help="Sofas, chairs or mattresses cleaned on the same visit." step="1" value={values.upholstery} onChange={v => set('upholstery', v)}/>
      <Field id="cc-upholstery-price" label="Price per upholstery piece ($)" value={values.upholsteryPrice} onChange={v => set('upholsteryPrice', v)}/></>}
      <Field id="cc-minimum" label="Minimum job charge ($)" help="The lowest price you accept for any visit." value={rug ? values.rugMinimum : values.minimum} onChange={v => set(rug ? 'rugMinimum' : 'minimum', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Cleaner’s job cost (optional)</h3>
    <div className="tool-inputs">
      <Field id="cc-hours" label="Labor hours" help="Total hours for all technicians, including setup and travel." step="0.25" value={values.laborHours} onChange={v => set('laborHours', v)}/>
      <Field id="cc-rate" label="Labor cost per hour ($)" help="Wage plus payroll taxes and insurance." value={values.laborRate} onChange={v => set('laborRate', v)}/>
      <Field id="cc-supplies" label="Supplies, fuel and wear ($)" value={values.supplies} onChange={v => set('supplies', v)}/>
      <Field id="cc-overhead" label="Overhead per job ($)" help="Van, insurance, marketing and software ÷ jobs per month." value={values.overhead} onChange={v => set('overhead', v)}/>
    </div>
  </>;
}

function CarpetResults({r}) {
  const rug = r.method === 'rug';
  const unit = r.method === 'rooms' ? ['Price per room (with extras)', r.perRoom === null ? '—' : money(r.perRoom)] : ['Price per square foot (with extras)', r.perSqFt === null ? '—' : '$' + r.perSqFt.toFixed(3)];
  return <>
    <Results rows={[[rug ? 'Rug cleaning price' : 'Carpet cleaning price', money(r.price)], unit, ['Cleaner’s profit on the job', money(r.profit)], ['Profit margin', pct(r.margin)]]}/>
    {r.minimumApplied && <p className="profit-tool-note" role="status">The items add up to {money(r.subtotal)}, which is below your minimum, so the minimum charge of {money(r.price)} applies.</p>}
    {r.market && <p className="profit-tool-note">Angi’s 2025 range of $0.20–$0.40 per square foot puts this area at about {money(r.market.low)}–{money(r.market.high)} for carpet alone.</p>}
    {r.price > 0 && r.profit < 0 && <p className="profit-tool-note" role="status">This price does not cover the job cost you entered. Raise the price or the minimum charge.</p>}
    <Breakdown caption="How the price adds up" rows={[...(rug ? [[`Rug, ${r.area.toLocaleString('en-US')} sq ft`, money(r.carpet)], ['Pickup and delivery', money(r.pickup)]] : [['Carpet', money(r.carpet)], ['Stairs', money(r.stairs)]]), ['Stain and pet spots', money(r.stainTotal)], [rug ? 'Rug protector' : 'Carpet protector', money(r.protector)], ...(rug ? [] : [['Upholstery', money(r.upholsteryTotal)]]), ['Total before minimum', money(r.subtotal)], ['Job cost', money(r.jobCost)]]}/>
  </>;
}

function CleaningQuoteInputs({values, setValues}) {
  const set = (key, value) => setValues(previous => ({...previous, [key]: value}));
  const office = values.property === 'office';
  return <>
    <label className="tool-field" htmlFor="cq-property"><span>What are you cleaning?</span>
      <select id="cq-property" value={values.property} onChange={event => setValues(event.target.value === 'office' ? officeQuoteDefaults : profitToolDefaults.cleaningQuote)}>
        <option value="house">House or apartment</option>
        <option value="office">Office or commercial space</option>
      </select>
    </label>
    <div className="tool-inputs">
      <Field id="cq-sqft" label="Square feet to clean" step="1" value={values.sqft} onChange={v => set('sqft', v)}/>
      <Field id="cq-rate" label="Square feet one cleaner cleans per hour" help={office ? 'Time your own jobs. Open offices are faster than restrooms and kitchens.' : 'Time your own jobs. Use a lower number for deep cleans and move-outs.'} step="1" value={values.sqftPerHour} onChange={v => set('sqftPerHour', v)}/>
      <Field id="cq-cleaners" label="Cleaners on the job" step="1" min="1" value={values.cleaners} onChange={v => set('cleaners', v)}/>
      <Field id="cq-labor" label="Labor cost per hour ($)" help="Wage plus payroll taxes and workers’ comp." value={values.laborRate} onChange={v => set('laborRate', v)}/>
      <Field id="cq-supplies" label="Supplies per visit ($)" value={values.supplies} onChange={v => set('supplies', v)}/>
      <Field id="cq-travel" label="Travel per visit ($)" value={values.travel} onChange={v => set('travel', v)}/>
      <Field id="cq-overhead" label="Overhead per visit ($)" help="Insurance, software, marketing and admin ÷ visits per month." value={values.overhead} onChange={v => set('overhead', v)}/>
      <Field id="cq-margin" label="Target profit margin (%)" help="Profit as a share of the price, before add-ons." value={values.margin} onChange={v => set('margin', v)}/>
      <Field id="cq-addons" label="Add-ons per visit ($)" help={office ? 'Interior windows, floor scrubbing or restocking.' : 'Inside oven, inside fridge, interior windows or laundry.'} value={values.addOns} onChange={v => set('addOns', v)}/>
      <Field id="cq-visits" label="Visits per month" help={office ? '4 = weekly, 13 = three times a week, 22 = every weekday.' : '1 = one-time or monthly, 2 = biweekly, 4 = weekly.'} step="1" value={values.visits} onChange={v => set('visits', v)}/>
    </div>
  </>;
}

function CleaningQuoteResults({r}) {
  const office = r.property === 'office';
  return <>
    <Results rows={[['Quote per visit', money(r.pricePerVisit)], ['Monthly price', money(r.monthly)], [office ? 'Price per sq ft per month' : 'Price per sq ft per visit', office ? (r.monthlyPerSqFt === null ? '—' : '$' + r.monthlyPerSqFt.toFixed(3)) : (r.perSqFt === null ? '—' : '$' + r.perSqFt.toFixed(3))], ['Time on site', r.hoursOnSite.toFixed(2) + ' hours']]}/>
    {r.market && <p className="profit-tool-note">{office
      ? <>Market check: ISSA lists general office cleaning at $0.09–$0.17 per sq ft per month, about {money(r.market.low)}–{money(r.market.high)} a month for this space.</>
      : <>Market check: HomeAdvisor’s 2025 range of $0.10–$0.20 per sq ft puts a standard clean of this home at about {money(r.market.low)}–{money(r.market.high)} a visit.</>}</p>}
    <Breakdown caption="Where the quote comes from (per visit)" rows={[['Labor hours', r.laborHours.toFixed(2)], ['Labor cost', money(r.labor)], ['Total cost', money(r.cost)], ['Profit', money(r.profitPerVisit)], ['Price per labor hour', r.perLaborHour === null ? '—' : money(r.perLaborHour)]]}/>
  </>;
}

function VariableCostInputs({values, set}) {
  return <>
    <label className="tool-field" htmlFor="vc-mode"><span>What do you know?</span>
      <select id="vc-mode" value={values.mode} onChange={event => set('mode', event.target.value)}>
        <option value="perUnit">The cost of one unit</option>
        <option value="totals">My total variable cost</option>
        <option value="fromTotal">My total cost and fixed costs</option>
      </select>
    </label>
    <div className="tool-inputs">
      <Field id="vc-units" label="Units made or sold in the period" help="Products, jobs, meals or hours. Use the same period as fixed costs." step="1" value={values.units} onChange={v => set('units', v)}/>
      {values.mode === 'perUnit'
        ? <><Field id="vc-materials" label="Materials per unit ($)" value={values.materials} onChange={v => set('materials', v)}/>
          <Field id="vc-labor" label="Labor per unit ($)" help="Only pay that rises with each unit, such as hourly or per-job pay." value={values.labor} onChange={v => set('labor', v)}/>
          <Field id="vc-packaging" label="Packaging and shipping per unit ($)" value={values.packaging} onChange={v => set('packaging', v)}/>
          <Field id="vc-other" label="Other variable cost per unit ($)" help="Payment fees, commission, fuel per job." value={values.other} onChange={v => set('other', v)}/></>
        : values.mode === 'fromTotal'
        ? <Field id="vc-total-cost" label="Total cost for the period ($)" help="Everything the business spent, fixed and variable together." value={values.totalCost} onChange={v => set('totalCost', v)}/>
        : <Field id="vc-total-variable" label="Total variable cost for the period ($)" help="From your books: materials, hourly labor, packaging and fees for these units." value={values.totalVariable} onChange={v => set('totalVariable', v)}/>}
      <Field id="vc-fixed" label="Total fixed costs for the period ($)" help="Rent, salaries, insurance, software and loan payments." value={values.fixedCosts} onChange={v => set('fixedCosts', v)}/>
    </div>
  </>;
}

function VariableCostResults({r}) {
  return <>
    <Results rows={[['Total variable cost', money(r.totalVariable)], ['Average variable cost per unit', money(r.averageVariable)], ['Average fixed cost per unit', money(r.averageFixed)], ['Total cost', money(r.totalCost)]]}/>
    {r.units > 0
      ? <p className="profit-tool-note">Each unit costs <strong>{money(r.averageTotal)}</strong> in total: {money(r.averageVariable)} variable + {money(r.averageFixed)} fixed. Variable costs are {pct(r.variableShare)} of total cost.</p>
      : <p className="profit-tool-note" role="status">Enter more than zero units to see the cost per unit.</p>}
    <Breakdown caption="Costs for the period" rows={[['Total variable cost', money(r.totalVariable)], ['Total fixed cost', money(r.fixedCosts)], ['Total cost', money(r.totalCost)], ['Average total cost per unit', money(r.averageTotal)]]}/>
  </>;
}

const inputs = {contribution:ContributionInputs, markup:MarkupInputs, codb:CodbInputs, tiktok:TiktokInputs, shopify:ShopifyInputs, carpet:CarpetInputs, variableCost:VariableCostInputs, ...nicheInputs, ...sellerMakerInputs, ...bidChartCateringInputs, ...fixedProrationInputs, ...atmCrochetInputs, ...snowInputs, ...lawnAreaInputs, ...cateringFoodInputs};
const results = {contribution:ContributionResults, markup:MarkupResults, codb:CodbResults, tiktok:TiktokResults, shopify:ShopifyResults, salesMix:SalesMixResults, payback:PaybackResults, carpet:CarpetResults, cleaningQuote:CleaningQuoteResults, variableCost:VariableCostResults, ...nicheResults, ...sellerMakerResults, ...bidChartCateringResults, ...fixedProrationResults, ...atmCrochetResults, ...snowResults, ...lawnAreaResults, ...cateringFoodResults};

// A kit brings its own form, engine and results, for a tool with data that other calculators should not load.
export default function ProfitToolCalculator({tool, slug, kit}) {
  const kind = tool.kind;
  const defaults = kit?.defaults ?? profitToolDefaults[kind], calculate = kit?.calculate ?? calculators[kind];
  const [values, setValues] = useState(defaults);
  const result = useMemo(() => calculate(values), [calculate, values]);
  const set = (key, value) => setValues(previous => ({...previous, [key]: value}));
  const Inputs = kit?.Inputs ?? inputs[kind];
  const Output = kit?.Output ?? results[kind];
  const [inputTitle, resultTitle] = kit?.titles ?? panelTitles[kind];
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
          {kind === 'salesMix' || kind === 'payback' || kind === 'cleaningQuote' || kind === 'tiktok' ? React.createElement(kind === 'salesMix' ? SalesMixInputs : kind === 'tiktok' ? TiktokInputs : kind === 'payback' ? PaybackInputs : CleaningQuoteInputs, {values, setValues}) : <Inputs values={values} set={set}/>}
          <button type="button" onClick={() => setValues(defaults)}>Reset example</button>
        </section>
        <section className="tool-panel" aria-labelledby="profit-tool-result-title">
          <h2 id="profit-tool-result-title">{resultTitle}</h2>
          {result.error ? <p role="status">{result.error}</p> : <Output r={result}/>}
        </section>
      <CalculatorAside slug={slug} tool={tool}><figure className="tool-image"><img {...responsiveFeatureProps(tool.image)} src={tool.image} width="1200" height="675" loading="lazy" decoding="async" alt={tool.alt}/></figure></CalculatorAside></div>
      <FreeToolGuide tool={tool} slug={slug} nextStep={tool.nextStep}/>
    </div>
  </div>;
}
