// Input forms and results for the ATM machine profit and crochet pricing calculators (December 30, 2026).
import React from 'react';
import {Breakdown, Field, Results, money, pct} from './profitToolParts.jsx';
import {Choice, PriceCheck, hoursText, whole} from './nicheToolViews.jsx';
import {atmProfit, crochetChannels, crochetPrice} from './atmCrochetEngine.js';

export const atmCrochetDefaults = {
  atm: {surcharge:'3', perDay:'6', days:'30', averageCash:'60', interchange:'0.25', processing:'0', shareType:'flat', locationShare:'0.50', connection:'20', insurance:'45', other:'40', load:'3000', reserve:'400', settleDays:'2', cashRate:'5', miles:'10', mileCost:'0.765', hours:'1', hourlyPay:'20', startup:'3500'},
  crochet: {skeinPrice:'5.99', skeinGrams:'85', usedGrams:'75', waste:'5', parts:'0.50', packaging:'0.75', timeMode:'hours', crochetHours:'1.5', rows:'30', tenRows:'30', finishHours:'0.25', sellHours:'0.25', laborRate:'15', monthlyOverhead:'40', monthlySales:'20', channel:'etsy', margin:'10', shipping:'6', boothFee:'75', fairSales:'30', wholesaleDiscount:'50', currentPrice:'30'},
};
export const atmCrochetCalculators = {atm:atmProfit, crochet:crochetPrice};
export const atmCrochetPanelTitles = {atm:['Your ATM machine', 'Monthly profit'], crochet:['Your crochet item', 'Price to charge']};

const one = value => value === null ? '—' : (Math.ceil(value * 10 - 1e-9) / 10).toFixed(1);
const months = value => value === null ? 'Never at this profit' : value < 1 ? 'Under 1 month' : value > 120 ? 'Over 10 years' : `${value.toFixed(1)} months`;

function Table({caption, headers, rows}) {
  return <div className="tool-table-wrap"><table>
    <caption>{caption}</caption>
    <thead><tr>{headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
    <tbody>{rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
  </table></div>;
}
const fields = (values, set) => ({id, name, ...rest}) => <Field id={id} value={values[name]} onChange={v => set(name, v)} {...rest}/>;

function AtmInputs({values, set}) {
  const field = fields(values, set);
  return <>
    <h3 className="profit-tool-subhead">Withdrawals and fees</h3>
    <div className="tool-inputs">
      {field({id:'atm-fee', name:'surcharge', label:'Fee you charge per withdrawal ($)', help:'The surcharge. Bankrate’s US average was $3.22 in 2025.'})}
      {field({id:'atm-day', name:'perDay', label:'Withdrawals per day', help:'Count only people who take cash. Not sure? Test 3, then 6.', step:'0.5'})}
      {field({id:'atm-days', name:'days', label:'Days open per month', step:'1'})}
      {field({id:'atm-average', name:'averageCash', label:'Average withdrawal ($)', help:'This sets how fast the machine runs out of cash.', step:'5'})}
      {field({id:'atm-interchange', name:'interchange', label:'Interchange you receive per withdrawal ($)', help:'A few cents from the card’s bank. Ask the processor, or enter 0.'})}
      {field({id:'atm-processing', name:'processing', label:'Processor fee per withdrawal ($)', help:'0 if your processor passes on the full fee.'})}
    </div>
    <h3 className="profit-tool-subhead">Location</h3>
    <div className="tool-inputs">
      <Choice id="atm-share-type" label="How the location is paid" value={values.shareType} onChange={type => { set('shareType', type); set('locationShare', type === 'percent' ? '30' : '0.50'); }} options={[['flat', 'Dollars per withdrawal'], ['percent', 'Percent of your fee']]}/>
      {field({id:'atm-share', name:'locationShare', label:values.shareType === 'percent' ? 'Location’s share (%)' : 'Location’s share per withdrawal ($)', help:'Enter 0 if you own the store.'})}
    </div>
    <h3 className="profit-tool-subhead">Cash in the machine</h3>
    <div className="tool-inputs">
      {field({id:'atm-load', name:'load', label:'Cash in a full machine ($)', step:'100'})}
      {field({id:'atm-reserve', name:'reserve', label:'Cash left when you refill ($)', help:'Refill before it is empty, or you lose withdrawals.', step:'50'})}
      {field({id:'atm-settle', name:'settleDays', label:'Days until the cash is back in your bank', help:'Usually the next business day. Weekends make it longer.', step:'1'})}
      {field({id:'atm-rate', name:'cashRate', label:'Yearly cost of that cash (%)', help:'Your loan rate, or what the money would earn in savings.', step:'0.5'})}
    </div>
    <h3 className="profit-tool-subhead">Refill trips</h3>
    <div className="tool-inputs">
      {field({id:'atm-miles', name:'miles', label:'Miles per refill trip', help:'Bank and machine, round trip.', step:'1'})}
      {field({id:'atm-mile-cost', name:'mileCost', label:'Vehicle cost per mile ($)', help:'0.765 is the IRS business rate for 2027.', step:'0.005'})}
      {field({id:'atm-hours', name:'hours', label:'Your hours per trip', help:'Bank, driving, loading and checking the count.', step:'0.25'})}
      {field({id:'atm-pay', name:'hourlyPay', label:'What an hour of your time is worth ($)'})}
    </div>
    <h3 className="profit-tool-subhead">Bills and start-up cost</h3>
    <div className="tool-inputs">
      {field({id:'atm-connection', name:'connection', label:'Internet or wireless per month ($)'})}
      {field({id:'atm-insurance', name:'insurance', label:'Insurance per month ($)'})}
      {field({id:'atm-other', name:'other', label:'Repairs, paper and other bills per month ($)'})}
      {field({id:'atm-startup', name:'startup', label:'Machine and setup cost ($)', help:'Machine, delivery, installation and signs. Not the cash inside.', step:'50'})}
    </div>
  </>;
}

function AtmResults({r}) {
  return <>
    <Results rows={[['Profit per month', money(r.profit)], ['Profit after paying for your time', money(r.afterTime)], ['Time to earn back the machine', months(r.paybackMonths)], ['Your cash tied up in the ATM', whole(r.cashTied)]]}/>
    {r.breakEvenPerDay === null
      ? <p className="profit-tool-note" role="status">Each withdrawal costs you more than it brings in, so a busier spot will not help. Raise your fee, lower the location’s share or load more cash per trip.</p>
      : <p className="profit-tool-note">You need about <strong>{one(r.breakEvenPerDay)} withdrawals a day</strong> to cover the bills{r.breakEvenWithTimePerDay === null ? '. At this load size, your refill time is never fully paid.' : `, and ${one(r.breakEvenWithTimePerDay)} a day to pay for your time as well.`}</p>}
    <p className="profit-tool-note">Customers take out {whole(Math.round(r.cashOut))} a month, so you refill {r.refills <= 1 ? 'about once a month' : <>about every <strong>{r.refillEvery.toFixed(1)} days</strong></>}. You need {whole(r.invested)} in total: {whole(r.startup)} for the machine and {whole(r.cashTied)} of cash.{r.yearlyReturn !== null && <> After paying for your time, that money earns {pct(r.yearlyReturn, 0)} a year.</>}</p>
    <Table caption="What if fewer or more people use it?" headers={['Withdrawals a day', 'Profit', 'After your time']} rows={r.scenarios.map(row => [String(Number(row.perDay.toFixed(1))), money(row.profit), money(row.afterTime)])}/>
    <Table caption="What if the location asks for more?" headers={['Location gets', 'They earn', 'You keep']} rows={r.deals.map(row => [row.label, money(row.location), money(row.profit)])}/>
    <Breakdown caption="Your month" rows={[['Withdrawal fees', money(r.fees)], ['Interchange', money(r.interchange)], ['Location’s share', money(r.location)], ['Processor fees', money(r.processing)], ['Internet, insurance and repairs', money(r.bills)], ['Driving', money(r.travel)], ['Cost of the cash', money(r.cashCost)], ['Profit', money(r.profit)], ['Profit per year', money(r.yearly)]]}/>
  </>;
}

function CrochetInputs({values, set}) {
  const field = fields(values, set);
  return <>
    <h3 className="profit-tool-subhead">Yarn and parts</h3>
    <div className="tool-inputs">
      {field({id:'cr-skein-price', name:'skeinPrice', label:'Price of one skein ($)', help:'Use the normal price, even if you bought it on sale.'})}
      {field({id:'cr-skein-grams', name:'skeinGrams', label:'Weight of one skein (g)', help:'Printed on the label.', step:'1'})}
      {field({id:'cr-used', name:'usedGrams', label:'Weight of the finished item (g)', help:'Weigh it on a kitchen scale before stuffing.', step:'1'})}
      {field({id:'cr-waste', name:'waste', label:'Yarn lost to tails and mistakes (%)', step:'1'})}
      {field({id:'cr-parts', name:'parts', label:'Other parts ($)', help:'Safety eyes, stuffing, buttons, zipper, label.'})}
      {field({id:'cr-pack', name:'packaging', label:'Tag, bag or mailer ($)'})}
    </div>
    <h3 className="profit-tool-subhead">Your time</h3>
    <div className="tool-inputs">
      <Choice id="cr-mode" label="How do you know your time?" value={values.timeMode} onChange={v => set('timeMode', v)} options={[['hours', 'I timed the whole item'], ['rows', 'I timed 10 rows']]}/>
      {values.timeMode === 'rows'
        ? <>{field({id:'cr-rows', name:'rows', label:'Rows or rounds in the item', step:'1'})}{field({id:'cr-ten', name:'tenRows', label:'Minutes for 10 average rows', help:'Time rows from the middle of the pattern.', step:'1'})}</>
        : field({id:'cr-hours', name:'crochetHours', label:'Crochet time (hours)', step:'0.25'})}
      {field({id:'cr-finish', name:'finishHours', label:'Finishing time (hours)', help:'Sewing, weaving in ends, blocking.', step:'0.05'})}
      {field({id:'cr-sell', name:'sellHours', label:'Selling time (hours)', help:'Photos, listing, messages and packing for one item.', step:'0.05'})}
      {field({id:'cr-rate', name:'laborRate', label:'Hourly pay you want ($)'})}
    </div>
    <h3 className="profit-tool-subhead">Your shop</h3>
    <div className="tool-inputs">
      {field({id:'cr-overhead', name:'monthlyOverhead', label:'Monthly overhead ($)', help:'Hooks, patterns, apps, website and ads.'})}
      {field({id:'cr-sales', name:'monthlySales', label:'Items you sell per month', step:'1', min:'1'})}
      <Choice id="cr-channel" label="Main place you sell" value={values.channel} onChange={v => set('channel', v)} options={Object.entries(crochetChannels).map(([id, c]) => [id, c.label])}/>
      {field({id:'cr-margin', name:'margin', label:'Extra profit for the business (%)', help:'Left after your pay. Enter 0 if your hourly pay is enough.', step:'1'})}
      {field({id:'cr-shipping', name:'shipping', label:'Shipping the buyer pays you ($)', help:'Etsy and card fees apply to it too.'})}
      {field({id:'cr-booth', name:'boothFee', label:'Craft fair booth fee ($)'})}
      {field({id:'cr-fair', name:'fairSales', label:'Items you sell at one fair', step:'1', min:'1'})}
      {field({id:'cr-wholesale', name:'wholesaleDiscount', label:'Wholesale discount (%)', help:'Shops usually pay about half of the retail price.', step:'5'})}
      {field({id:'cr-current', name:'currentPrice', label:'Price you charge or see online ($, optional)', help:'See what that price pays you per hour.'})}
    </div>
  </>;
}

function CrochetResults({r}) {
  const current = r.current;
  return <>
    <Results rows={[['Charge for this item', whole(r.price)], ['Lowest price that pays your hourly rate', money(r.minimum)], ['Yarn, parts and packaging', money(r.materials)], ['Total time', hoursText(r.hours)]]}/>
    <PriceCheck current={current} minimum={r.minimum}>{current && (current.hourly > 0
      ? <>You really earn <strong>{money(current.hourly)} an hour</strong>, not {money(r.laborRate)}.</>
      : <>It does not even cover yarn, fees and overhead, so your time is unpaid.</>)}</PriceCheck>
    {current && current.hoursAllowed !== null && current.hourly < r.laborRate && current.hoursAllowed > 0 && <p className="profit-tool-note">To earn {money(r.laborRate)} an hour at {whole(current.price)}, the whole job has to take <strong>{hoursText(current.hoursAllowed)}</strong> or less. It takes {hoursText(r.hours)} now.</p>}
    <Table caption="What each price pays you" headers={['Price', 'Fees', 'Pay per hour']} rows={r.points.map(row => [whole(row.price), money(row.fees), row.hourly > 0 ? money(row.hourly) : 'Nothing'])}/>
    <Table caption={`One ${whole(r.price)} item in 4 places`} headers={['Where you sell', 'Pay per hour', 'Price needed']} rows={r.channels.map(row => [row.label, row.hourly > 0 ? money(row.hourly) : 'Nothing', whole(Math.ceil(Math.round(row.needed * 100) / 100))])}/>
    <p className="profit-tool-note">“Price needed” is the shelf price that pays your hourly rate and the extra profit in that place. {r.wholesaleProfit < 0
      ? <>A shop paying {money(r.wholesale)} does not cover your full cost of {money(r.cost)}.</>
      : <>A shop paying {money(r.wholesale)} covers your full cost of {money(r.cost)}.</>}</p>
    <Breakdown caption="Where the price goes" rows={[[`Yarn, ${Math.round(r.yarnGrams)} g`, money(r.yarn)], ['Other parts', money(r.parts)], ['Tag, bag or mailer', money(r.packaging)], ['Overhead', money(r.overhead)], ['Your pay', money(r.labor)], ['Selling fees', money(r.fees)], ['Extra profit', money(r.profit)]]}/>
  </>;
}

export const atmCrochetInputs = {atm:AtmInputs, crochet:CrochetInputs};
export const atmCrochetResults = {atm:AtmResults, crochet:CrochetResults};
