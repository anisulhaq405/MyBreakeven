// Input forms and results for the Poshmark, Mercari, candle and dog grooming calculators (December 23, 2026).
import React from 'react';
import {Breakdown, Field, Results, money, pct} from './profitToolParts.jsx';
import {Choice, PriceCheck, hoursText, whole} from './nicheToolViews.jsx';
import {POSHMARK_SHIPPING, mercariLabels, mercariProfit, poshmarkProfit, poshmarkWeights} from './marketplacePayoutEngine.js';
import {candleChannels, candlePrice, groomingCoats, groomingConditions, groomingMinutes, groomingPrice, groomingServices, groomingSizes} from './makerServicePriceEngine.js';

export const sellerMakerDefaults = {
  poshmark: {price:'45', itemCost:'12', shipDiscount:'0', weight:'standard', upgrade:'0', supplies:'0.75', ads:'0', minutes:'30', goal:'20', offer:'20', offerShip:'2', bundle:'3'},
  mercari: {price:'40', weight:'lb1', label:'7.99', shipping:'buyer', itemCost:'10', supplies:'0.75', payout:'direct', cashOutSales:'5', minutes:'25', goal:'20', offer:'10'},
  candle: {channel:'etsy', fill:'8.5', load:'8', waxPrice:'108.47', waxLb:'45', oilPrice:'30.77', oilOz:'16', jar:'2.10', wick:'0.15', label:'0.40', box:'0.95', supplyShipping:'10', made:'24', loss:'4', hours:'3', laborRate:'20', monthlyOverhead:'150', monthlySales:'100', margin:'25', shipping:'9', boothFee:'75', fairSales:'40', wholesaleDiscount:'50', currentPrice:'16'},
  grooming: {service:'full', size:'medium', coat:'curly', condition:'kept', minutes:'120', extraMinutes:'0', payType:'hourly', payRate:'22', commission:'50', payrollTax:'10', monthlyOverhead:'1800', monthlyHours:'120', supplies:'6', noShow:'5', driveMinutes:'0', miles:'0', mileCost:'0.765', margin:'15', feeRate:'2.6', feeFixed:'0.15', dayHours:'7', currentPrice:'85'},
};
export const sellerMakerCalculators = {poshmark:poshmarkProfit, mercari:mercariProfit, candle:candlePrice, grooming:groomingPrice};
export const sellerMakerPanelTitles = {
  poshmark:['Your Poshmark sale', 'What you keep'],
  mercari:['Your Mercari sale', 'What you keep'],
  candle:['Your candle batch', 'Price to charge'],
  grooming:['Your grooming appointment', 'Price to charge'],
};

function Table({caption, headers, rows}) {
  return <div className="tool-table-wrap"><table>
    <caption>{caption}</caption>
    <thead><tr>{headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
    <tbody>{rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
  </table></div>;
}
const offerLabel = step => step === 0 ? 'Full price' : `${step}% off`;
const platformRows = rows => rows.map(row => [row.name, money(row.fee), money(row.profit)]);

function PoshmarkInputs({values, set}) {
  return <>
    <h3 className="profit-tool-subhead">The sale</h3>
    <div className="tool-inputs">
      <Field id="pm-price" label="Sale price ($)" help="The price the buyer pays for the item, after any accepted offer." value={values.price} onChange={v => set('price', v)}/>
      <Field id="pm-cost" label="What you paid for the item ($)" value={values.itemCost} onChange={v => set('itemCost', v)}/>
      <Field id="pm-ship" label="Shipping discount you gave ($)" help={`0 if the buyer paid the full label. Free shipping costs you up to ${money(POSHMARK_SHIPPING)}.`} value={values.shipDiscount} onChange={v => set('shipDiscount', v)}/>
      <Choice id="pm-weight" label="Package weight" value={values.weight} onChange={id => { set('weight', id); set('upgrade', String(poshmarkWeights[id].upgrade)); }} options={Object.entries(poshmarkWeights).map(([id, w]) => [id, w.label])}/>
      <Field id="pm-upgrade" label="Heavy label upgrade ($)" help="Filled in from the weight. Over 25 lb, enter the full postage shown on your label." value={values.upgrade} onChange={v => set('upgrade', v)}/>
      <Field id="pm-supplies" label="Packing supplies ($)" help="Mailer, tissue, tape and thank-you card." value={values.supplies} onChange={v => set('supplies', v)}/>
      <Field id="pm-ads" label="Promoted Closet cost for this sale ($)" help="Weekly ad spend ÷ sales that week. 0 if you do not use it." value={values.ads} onChange={v => set('ads', v)}/>
      <Field id="pm-minutes" label="Your time on this item (minutes)" help="Finding, photos, listing, messages and packing." step="5" value={values.minutes} onChange={v => set('minutes', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Your next listing</h3>
    <div className="tool-inputs">
      <Field id="pm-goal" label="Profit you want ($)" value={values.goal} onChange={v => set('goal', v)}/>
      <Field id="pm-offer" label="Offer you expect to accept (% off)" help="Offers to Likers start at 10% off." step="5" value={values.offer} onChange={v => set('offer', v)}/>
      <Field id="pm-offer-ship" label="Shipping discount in that offer ($)" help="Offers to Likers must include one. You pay for it." value={values.offerShip} onChange={v => set('offerShip', v)}/>
      <Field id="pm-bundle" label="Items like this in one bundle" help="Shows if one order saves you fees." step="1" min="1" value={values.bundle} onChange={v => set('bundle', v)}/>
    </div>
  </>;
}

function PoshmarkResults({r}) {
  return <>
    <Results rows={[['Poshmark fee', money(r.fee)], ['Poshmark pays you', money(r.payout)], ['Your profit', money(r.profit)], ['Profit for each hour of work', money(r.perHour)]]}/>
    <p className="profit-tool-note"><strong>List it at {whole(r.listPrice)}.</strong> You can then accept {r.offer}% off, give {money(r.offerShip)} off shipping and still make {money(r.goal)}. Do not accept less than <strong>{money(r.lowestOffer)}</strong> for this item, or you lose money.</p>
    <Table caption="What you make if you accept an offer" headers={['Offer', 'Price', 'Profit']} rows={r.offers.map(row => [offerLabel(row.step), money(row.price), money(row.profit)])}/>
    <p className="profit-tool-note">{r.bundle.items < 2
      ? 'Enter 2 or more items to compare one bundle with separate sales.'
      : r.bundle.saving > 0.004
        ? <>Selling {r.bundle.items} of these in one bundle costs {money(r.bundle.bundleFees)} in fees, not {money(r.bundle.separateFees)}. You keep <strong>{money(r.bundle.saving)} more</strong>.</>
        : <>A bundle of {r.bundle.items} saves no Poshmark fees at this price. Bundles cut fees when each item is under $14.75.</>}</p>
    <Table caption="Same item at the same price elsewhere" headers={['Where', 'Fees', 'Profit']} rows={platformRows(r.platforms)}/>
    <p className="profit-tool-note">This comparison assumes the buyer pays $7.99 shipping off Poshmark, with no ads or shipping discount. Sales tax is left out, and it adds a little to eBay and Whatnot fees.</p>
    <Breakdown caption="Your sale, line by line" rows={[['Sale price', money(r.price)], [r.price < 15 ? 'Poshmark flat fee' : 'Poshmark fee, 20%', money(r.fee)], ['Shipping discount', money(r.shipDiscount)], ['Heavy label upgrade', money(r.upgrade)], ['Item cost', money(r.itemCost)], ['Supplies and ads', money(r.supplies + r.ads)], ['Profit', money(r.profit)], ['Profit margin', pct(r.margin)], ['Return on item cost', pct(r.roi, 0)]]}/>
  </>;
}

function MercariInputs({values, set}) {
  return <>
    <h3 className="profit-tool-subhead">The sale</h3>
    <div className="tool-inputs">
      <Field id="mc-price" label="Item price ($)" help="The price the buyer pays for the item, after any accepted offer." value={values.price} onChange={v => set('price', v)}/>
      <Field id="mc-cost" label="What you paid for the item ($)" value={values.itemCost} onChange={v => set('itemCost', v)}/>
      <Choice id="mc-weight" label="Packed weight" value={values.weight} onChange={id => { set('weight', id); set('label', String(mercariLabels[id].cost)); }} options={Object.entries(mercariLabels).map(([id, l]) => [id, l.label])}/>
      <Field id="mc-label" label="Shipping label ($)" help={`Lowest Mercari label for this weight: ${mercariLabels[values.weight].carrier}. Change it if yours differs.`} value={values.label} onChange={v => set('label', v)}/>
      <Choice id="mc-shipping" label="Who pays shipping?" value={values.shipping} onChange={v => set('shipping', v)} options={[['buyer', 'The buyer pays'], ['seller', 'I pay (free shipping)']]}/>
      <Field id="mc-supplies" label="Packing supplies ($)" value={values.supplies} onChange={v => set('supplies', v)}/>
      <Choice id="mc-payout" label="How you cash out" value={values.payout} onChange={v => set('payout', v)} options={[['direct', 'Direct deposit, free'], ['instant', 'Instant Pay, $3 each time']]}/>
      {values.payout === 'instant' && <Field id="mc-cashout" label="Sales in each cash-out" help="The $3 is shared between them." step="1" min="1" value={values.cashOutSales} onChange={v => set('cashOutSales', v)}/>}
      <Field id="mc-minutes" label="Your time on this item (minutes)" help="Finding, photos, listing, messages and packing." step="5" value={values.minutes} onChange={v => set('minutes', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Your next listing</h3>
    <div className="tool-inputs">
      <Field id="mc-goal" label="Profit you want ($)" value={values.goal} onChange={v => set('goal', v)}/>
      <Field id="mc-offer" label="Discount you expect to give (%)" help="Promote starts at 5% off and Offer to Likers at 10%." step="5" value={values.offer} onChange={v => set('offer', v)}/>
    </div>
  </>;
}

function MercariResults({r}) {
  const {buyer, sellerSamePrice, sellerRaised} = r.shippingChoice;
  return <>
    <Results rows={[['Mercari fee', money(r.fee)], ['Mercari pays you', money(r.payout)], ['Your profit', money(r.profit)], ['Profit for each hour of work', money(r.perHour)]]}/>
    <p className="profit-tool-note"><strong>List it at {whole(r.listPrice)}.</strong> You can then give {r.offer}% off and still make {money(r.goal)}. Below <strong>{money(r.breakEven)}</strong> you lose money on this item.</p>
    <Table caption="Should you offer free shipping?" headers={['Choice', 'Buyer pays', 'Profit']} rows={[
      [`${money(buyer.price)}, buyer pays shipping`, money(buyer.buyerTotal), money(buyer.profit)],
      [`${money(sellerSamePrice.price)}, free shipping`, money(sellerSamePrice.buyerTotal), money(sellerSamePrice.profit)],
      [`${money(sellerRaised.price)}, free shipping`, money(sellerRaised.buyerTotal), money(sellerRaised.profit)],
    ]}/>
    <p className="profit-tool-note">“Buyer pays” includes Mercari’s 3.6% buyer fee but not sales tax.</p>
    <Table caption="What you make if you lower the price" headers={['Discount', 'Price', 'Profit']} rows={r.offers.map(row => [offerLabel(row.step), money(row.price), money(row.profit)])}/>
    <Table caption="Same item at the same price elsewhere" headers={['Where', 'Fees', 'Profit']} rows={platformRows(r.platforms)}/>
    <p className="profit-tool-note">This comparison assumes the buyer pays shipping and no ads. Sales tax is left out, and it adds a little to eBay and Whatnot fees.</p>
    <Breakdown caption="Your sale, line by line" rows={[['Item price', money(r.price)], ['Mercari fee, 10%', money(r.fee)], ['Label you paid', money(r.labelPaid)], ['Item cost', money(r.itemCost)], ['Packing supplies', money(r.supplies)], ['Share of Instant Pay fee', money(r.cashOut)], ['Profit', money(r.profit)], ['Profit margin', pct(r.margin)], ['Return on item cost', pct(r.roi, 0)]]}/>
  </>;
}

function CandleInputs({values, set}) {
  return <>
    <h3 className="profit-tool-subhead">Wax and fragrance</h3>
    <div className="tool-inputs">
      <Field id="cn-fill" label="Fill weight per candle (oz)" help="Scented wax in one jar, by weight. Not the jar’s fluid ounces." step="0.1" value={values.fill} onChange={v => set('fill', v)}/>
      <Field id="cn-load" label="Fragrance load (%)" help="Share of the wax weight. Stay under your wax maker’s limit." step="0.5" value={values.load} onChange={v => set('load', v)}/>
      <Field id="cn-wax-price" label="Wax pack price ($)" value={values.waxPrice} onChange={v => set('waxPrice', v)}/>
      <Field id="cn-wax-lb" label="Wax pack size (lb)" step="1" value={values.waxLb} onChange={v => set('waxLb', v)}/>
      <Field id="cn-oil-price" label="Fragrance oil bottle price ($)" value={values.oilPrice} onChange={v => set('oilPrice', v)}/>
      <Field id="cn-oil-oz" label="Fragrance oil bottle size (oz)" step="1" value={values.oilOz} onChange={v => set('oilOz', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Parts for one candle</h3>
    <div className="tool-inputs">
      <Field id="cn-jar" label="Jar and lid ($)" value={values.jar} onChange={v => set('jar', v)}/>
      <Field id="cn-wick" label="Wick and sticker ($)" value={values.wick} onChange={v => set('wick', v)}/>
      <Field id="cn-label" label="Labels ($)" help="Front label plus the warning label." value={values.label} onChange={v => set('label', v)}/>
      <Field id="cn-box" label="Box and packing ($)" value={values.box} onChange={v => set('box', v)}/>
      <Field id="cn-freight" label="Shipping on your supplies (%)" help="Freight you paid ÷ cost of the supplies." step="1" value={values.supplyShipping} onChange={v => set('supplyShipping', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Your batch and business</h3>
    <div className="tool-inputs">
      <Field id="cn-made" label="Candles in one batch" step="1" min="1" value={values.made} onChange={v => set('made', v)}/>
      <Field id="cn-loss" label="Test burns and rejects (%)" help="Candles you make but cannot sell." step="1" value={values.loss} onChange={v => set('loss', v)}/>
      <Field id="cn-hours" label="Hands-on hours per batch" help="Pouring, wicking, labels, boxing and cleanup. Not cooling time." step="0.25" value={values.hours} onChange={v => set('hours', v)}/>
      <Field id="cn-rate" label="Your hourly pay ($)" value={values.laborRate} onChange={v => set('laborRate', v)}/>
      <Field id="cn-overhead" label="Monthly overhead ($)" help="Insurance, website, software, power and new scent tests." value={values.monthlyOverhead} onChange={v => set('monthlyOverhead', v)}/>
      <Field id="cn-sales" label="Candles you sell per month" step="1" min="1" value={values.monthlySales} onChange={v => set('monthlySales', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Where you sell</h3>
    <div className="tool-inputs">
      <Choice id="cn-channel" label="Main place you sell" value={values.channel} onChange={v => set('channel', v)} options={Object.entries(candleChannels).map(([id, c]) => [id, c.label])}/>
      <Field id="cn-margin" label="Target profit margin (%)" help="Profit left after you are paid for your time." value={values.margin} onChange={v => set('margin', v)}/>
      <Field id="cn-shipping" label="Shipping the buyer pays you ($)" help="Etsy and card fees apply to it too." value={values.shipping} onChange={v => set('shipping', v)}/>
      <Field id="cn-booth" label="Craft fair booth fee ($)" value={values.boothFee} onChange={v => set('boothFee', v)}/>
      <Field id="cn-fair" label="Candles you sell at one fair" step="1" min="1" value={values.fairSales} onChange={v => set('fairSales', v)}/>
      <Field id="cn-wholesale" label="Wholesale discount (%)" help="Shops usually pay about half of the retail price." step="5" value={values.wholesaleDiscount} onChange={v => set('wholesaleDiscount', v)}/>
      <Field id="cn-current" label="Price you charge now ($, optional)" help="See if today’s price really pays." value={values.currentPrice} onChange={v => set('currentPrice', v)}/>
    </div>
  </>;
}

function CandleResults({r}) {
  return <>
    <Results rows={[['Charge for this candle', whole(r.price)], ['Real cost to make one', money(r.cost)], ['Profit on each candle', money(r.profit)], ['Lowest price before you lose money', money(r.minimum)]]}/>
    <PriceCheck current={r.current} minimum={r.minimum}/>
    <Table caption={`One ${whole(r.price)} candle in 5 places`} headers={['Where you sell', 'Profit', 'Price needed']} rows={r.channels.map(row => [row.label, money(row.profit), whole(Math.ceil(Math.round(row.needed * 100) / 100))])}/>
    <p className="profit-tool-note">“Price needed” is the shelf price that gives you your target margin in that place. {r.wholesaleProfit < 0
      ? <>At {money(r.wholesale)} wholesale you lose {money(-r.wholesaleProfit)} on every candle. Lower the cost or raise the price before you say yes to a shop.</>
      : <>At {money(r.wholesale)} wholesale you still make {money(r.wholesaleProfit)} on every candle.</>}</p>
    <Breakdown caption="Cost of one candle" rows={[['Wax', money(r.wax)], ['Fragrance oil', money(r.oil)], ['Jar and lid', money(r.jar)], ['Wick', money(r.wick)], ['Labels', money(r.label)], ['Box and packing', money(r.box)], ['Shipping on supplies', money(r.freight)], ['Your time', money(r.labor)], ['Test burns and rejects', money(r.lost)], ['Overhead', money(r.overhead)], ['Total cost', money(r.cost)]]}/>
    <p className="profit-tool-note">For one batch, weigh <strong>{r.batchWaxLb.toFixed(2)} lb of wax</strong> and <strong>{r.batchOil.toFixed(1)} oz of fragrance oil</strong>. {r.breakEvenCandles === null
      ? 'At this price no number of candles covers your monthly overhead.'
      : <>You need to sell {r.breakEvenCandles} candles a month to cover your overhead. {r.monthlyProfit >= 0 ? <>At your sales, {money(r.monthlyProfit)} a month is left as profit.</> : <>At your sales you are {money(-r.monthlyProfit)} a month short.</>}</>}</p>
  </>;
}

function GroomingInputs({values, set}) {
  const pick = patch => {
    const next = {...values, ...patch};
    for (const [key, value] of Object.entries(patch)) set(key, value);
    set('minutes', String(groomingMinutes[next.service][next.size][next.coat]));
  };
  return <>
    <div className="tool-inputs">
      <Choice id="dg-service" label="Service" value={values.service} onChange={v => pick({service:v})} options={Object.entries(groomingServices)}/>
      <Choice id="dg-size" label="Dog size" value={values.size} onChange={v => pick({size:v})} options={groomingSizes.map(s => [s.id, s.label])}/>
      <Choice id="dg-coat" label="Coat type" value={values.coat} onChange={v => pick({coat:v})} options={groomingCoats.map(c => [c.id, c.label])}/>
      <Choice id="dg-condition" label="Coat condition" value={values.condition} onChange={id => { set('condition', id); set('extraMinutes', String(groomingConditions.find(c => c.id === id).extra)); }} options={groomingConditions.map(c => [c.id, c.label])}/>
    </div>
    <h3 className="profit-tool-subhead">Time</h3>
    <div className="tool-inputs">
      <Field id="dg-minutes" label="Hands-on minutes for this dog" help="Filled in from size and coat. Include check-in and cleanup, then use your own times." step="5" value={values.minutes} onChange={v => set('minutes', v)}/>
      <Field id="dg-extra" label="Extra minutes for matting or behavior" help="Filled in from the coat condition. Add time for a nervous dog." step="5" value={values.extraMinutes} onChange={v => set('extraMinutes', v)}/>
      <Field id="dg-drive" label="Drive and setup minutes" help="Mobile and house-call groomers only." step="5" value={values.driveMinutes} onChange={v => set('driveMinutes', v)}/>
      <Field id="dg-day" label="Grooming hours in your day" step="0.5" value={values.dayHours} onChange={v => set('dayHours', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Groomer pay</h3>
    <div className="tool-inputs">
      <Choice id="dg-pay-type" label="How the groomer is paid" value={values.payType} onChange={v => set('payType', v)} options={[['hourly', 'By the hour'], ['commission', 'Commission on the price']]}/>
      {values.payType === 'commission'
        ? <Field id="dg-commission" label="Commission (%)" help="45% to 50% is common for employees." step="1" value={values.commission} onChange={v => set('commission', v)}/>
        : <Field id="dg-pay" label="Pay per hour ($)" help="Employee pay, or what you want to earn yourself." value={values.payRate} onChange={v => set('payRate', v)}/>}
      <Field id="dg-tax" label="Payroll taxes (%)" help="7.65% FICA plus state costs. Enter 0 if you work for yourself." value={values.payrollTax} onChange={v => set('payrollTax', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Costs and profit</h3>
    <div className="tool-inputs">
      <Field id="dg-overhead" label="Monthly overhead ($)" help="Rent or van, power, water, insurance, software and blade sharpening." value={values.monthlyOverhead} onChange={v => set('monthlyOverhead', v)}/>
      <Field id="dg-hours" label="Booked grooming hours per month" help="Hours with a dog on the table, for all groomers." step="5" value={values.monthlyHours} onChange={v => set('monthlyHours', v)}/>
      <Field id="dg-supplies" label="Shampoo, towels and supplies per dog ($)" value={values.supplies} onChange={v => set('supplies', v)}/>
      <Field id="dg-noshow" label="No-shows and late cancels (%)" step="1" value={values.noShow} onChange={v => set('noShow', v)}/>
      <Field id="dg-miles" label="Round-trip miles" help="Enter 0 if dogs come to you." step="1" value={values.miles} onChange={v => set('miles', v)}/>
      <Field id="dg-mile-cost" label="Vehicle cost per mile ($)" help="0.765 is the IRS business rate for 2027." step="0.005" value={values.mileCost} onChange={v => set('mileCost', v)}/>
      <Field id="dg-margin" label="Target profit margin (%)" help="Profit for the business after the groomer is paid." value={values.margin} onChange={v => set('margin', v)}/>
      <Field id="dg-fee" label="Card fee (%)" help="Square in person: 2.6% + $0.15." value={values.feeRate} onChange={v => set('feeRate', v)}/>
      <Field id="dg-fee-fixed" label="Fixed card fee ($)" value={values.feeFixed} onChange={v => set('feeFixed', v)}/>
      <Field id="dg-current" label="Price you charge now ($, optional)" help="See if today’s price really pays." value={values.currentPrice} onChange={v => set('currentPrice', v)}/>
    </div>
  </>;
}

function GroomingResults({r}) {
  return <>
    <Results rows={[['Charge the client', whole(r.price)], ['Business profit on this dog', money(r.profit)], ['Lowest price before you lose money', money(r.minimum)], ['Price per hour of table time', money(r.revenuePerHour)]]}/>
    <PriceCheck current={r.current} minimum={r.minimum}/>
    <p className="profit-tool-note">This appointment takes {hoursText(r.hours)}. Add <strong>{money(r.per15)}</strong> for every extra 15 minutes of matting or handling.</p>
    <Table caption="Your price menu at your speed, well-kept coat" headers={['Size', ...groomingCoats.map(coat => coat.short)]} rows={r.menu.map(row => [row.label.split(',')[0], ...row.prices.map(whole)])}/>
    <p className="profit-tool-note">{r.day.dogs > 0
      ? <>A day of only this type of dog fits {r.day.dogs} {r.day.dogs === 1 ? 'appointment' : 'appointments'}: about {money(r.day.sales)} in sales after no-shows and {money(r.day.profit)} of business profit.</>
      : 'This appointment is longer than your grooming day.'}</p>
    <Breakdown caption="Where the price goes" rows={[[r.byCommission ? 'Commission and payroll taxes' : 'Groomer pay and payroll taxes', money(r.byCommission ? r.commission : r.pay)], ['Overhead', money(r.overhead)], ['Cost of no-shows', money(r.missed)], ['Shampoo and supplies', money(r.supplies)], ['Travel', money(r.travel)], ['Card fee', money(r.fee)], ['Profit', money(r.profit)]]}/>
  </>;
}

export const sellerMakerInputs = {poshmark:PoshmarkInputs, mercari:MercariInputs, candle:CandleInputs, grooming:GroomingInputs};
export const sellerMakerResults = {poshmark:PoshmarkResults, mercari:MercariResults, candle:CandleResults, grooming:GroomingResults};
