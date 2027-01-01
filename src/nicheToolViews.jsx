// Input forms and results for the car detailing, vending machine and cake calculators (December 22, 2026).
import React from 'react';
import {Breakdown, Field, Results, money, pct} from './profitToolParts.jsx';
import {cakePrice, cakeServings, detailingConditions, detailingMarket, detailingPrice, detailingServices, detailingSizes, vendingProfit} from './nichePriceEngine.js';

export const hoursText = value => Number(value.toFixed(2)) + (Math.abs(value - 1) < 0.005 ? ' hour' : ' hours');
const oneDecimal = value => value === null ? '—' : (Math.ceil(value * 10 - 1e-9) / 10).toFixed(1);
const monthsText = value => value === null ? 'Not at these numbers' : value.toFixed(1) + ' months';
export const whole = value => money(value).replace(/\.00$/, '');

export const nicheDefaults = {
  detailing: {service:'full', size:'medium', condition:'normal', hours:'3', sizeExtra:'20', conditionExtra:'0', addOnHours:'0', laborRate:'25', products:'15', miles:'20', mileCost:'0.765', driveHours:'0.5', overhead:'25', margin:'30', feeRate:'2.6', feeFixed:'0.15', currentPrice:'180'},
  vending: {machines:'1', itemsPerDay:'10', days:'30', price:'2', itemCost:'1', waste:'3', commission:'10', salesTax:'0', cardShare:'70', cardFee:'5.95', readerFee:'9.99', otherMonthly:'15', trips:'4', milesPerTrip:'10', mileCost:'0.765', hoursPerTrip:'1', hourlyPay:'20', startup:'4500'},
  cake: {slice:'party', tier1:'r8', tier2:'', tier3:'', ingredients:'24', packaging:'6', bakeHours:'1', decorateHours:'2', adminHours:'0.5', laborRate:'20', overhead:'10', miles:'0', mileCost:'0.765', driveHours:'0', margin:'20', feeRate:'3.3', feeFixed:'0.30', currentPrice:'100'},
};
// Second worked example on the cake page: a three-tier wedding cake with delivery.
export const weddingCakeExample = {...nicheDefaults.cake, slice:'wedding', tier1:'r10', tier2:'r8', tier3:'r6', ingredients:'85', packaging:'25', bakeHours:'3', decorateHours:'8', adminHours:'1.5', overhead:'25', miles:'30', driveHours:'1', currentPrice:''};

export const nicheCalculators = {detailing:detailingPrice, vending:vendingProfit, cake:cakePrice};
export const nichePanelTitles = {
  detailing:['Your detailing job', 'Price to charge'],
  vending:['Your vending machine', 'Monthly profit'],
  cake:['Your cake', 'Price to charge'],
};

export function Choice({id, label, help, value, onChange, options}) {
  return <label className="tool-field" htmlFor={id}>
    <span>{label}</span>
    <select id={id} value={value} onChange={event => onChange(event.target.value)} aria-describedby={help ? id + '-help' : undefined}>
      {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select>
    {help && <small id={id + '-help'}>{help}</small>}
  </label>;
}

export function PriceCheck({current, minimum, children}) {
  if (!current) return null;
  return <p className="profit-tool-note" role="status">
    <strong>Your current price of {whole(current.price)}:</strong> {current.profit >= 0
      ? <>it leaves {money(current.profit)} of profit ({pct(current.margin)}) after every cost above.</>
      : <>it falls {money(-current.profit)} short of your costs. You need at least {money(minimum)} to break even.</>} {children}
  </p>;
}

function DetailingInputs({values, set}) {
  const extraFor = (list, id) => String(list.find(item => item.id === id).extra);
  const pickService = id => { set('service', id); set('hours', detailingServices[id].hours); set('products', detailingServices[id].products); };
  return <>
    <div className="tool-inputs">
      <Choice id="cd-service" label="Service" value={values.service} onChange={pickService} options={Object.entries(detailingServices).map(([id, s]) => [id, s.label])}/>
      <Choice id="cd-size" label="Vehicle size" value={values.size} onChange={id => { set('size', id); set('sizeExtra', extraFor(detailingSizes, id)); }} options={detailingSizes.map(s => [s.id, s.label])}/>
      <Choice id="cd-condition" label="Condition" value={values.condition} onChange={id => { set('condition', id); set('conditionExtra', extraFor(detailingConditions, id)); }} options={detailingConditions.map(c => [c.id, c.label])}/>
    </div>
    <h3 className="profit-tool-subhead">Time</h3>
    <div className="tool-inputs">
      <Field id="cd-hours" label="Hours for a sedan in normal condition" help="Add everyone’s hours together. Time your last few jobs." step="0.25" value={values.hours} onChange={v => set('hours', v)}/>
      <Field id="cd-size-extra" label="Extra time for vehicle size (%)" help="Filled in when you pick a size. Change it to match your own jobs." step="5" value={values.sizeExtra} onChange={v => set('sizeExtra', v)}/>
      <Field id="cd-condition-extra" label="Extra time for condition (%)" help="Filled in when you pick a condition. Inspect the car before you confirm." step="5" value={values.conditionExtra} onChange={v => set('conditionExtra', v)}/>
      <Field id="cd-addon" label="Add-on work (hours)" help="Engine bay, headlights, odor removal or clay bar." step="0.25" value={values.addOnHours} onChange={v => set('addOnHours', v)}/>
      <Field id="cd-drive" label="Drive and setup time (hours)" help="Round trip. Enter 0 if customers come to your shop." step="0.25" value={values.driveHours} onChange={v => set('driveHours', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Costs and profit</h3>
    <div className="tool-inputs">
      <Field id="cd-labor" label="Labor cost per hour ($)" help="Employee pay plus payroll taxes, or the hourly pay you want." value={values.laborRate} onChange={v => set('laborRate', v)}/>
      <Field id="cd-products" label="Products and towels ($)" help="Soap, cleaners, dressing, pads and water for this car." value={values.products} onChange={v => set('products', v)}/>
      <Field id="cd-miles" label="Round-trip miles" step="1" value={values.miles} onChange={v => set('miles', v)}/>
      <Field id="cd-mile-cost" label="Vehicle cost per mile ($)" help="0.765 is the IRS business rate for 2027." step="0.005" value={values.mileCost} onChange={v => set('mileCost', v)}/>
      <Field id="cd-overhead" label="Overhead per job ($)" help="Insurance, software, ads and equipment ÷ jobs per month." value={values.overhead} onChange={v => set('overhead', v)}/>
      <Field id="cd-margin" label="Target profit margin (%)" help="Profit as a share of the price, after labor is paid." value={values.margin} onChange={v => set('margin', v)}/>
      <Field id="cd-fee" label="Card fee (%)" help="Square in person: 2.6% + $0.15." value={values.feeRate} onChange={v => set('feeRate', v)}/>
      <Field id="cd-fee-fixed" label="Fixed card fee ($)" value={values.feeFixed} onChange={v => set('feeFixed', v)}/>
      <Field id="cd-current" label="Price you charge now ($, optional)" help="See if today’s price really pays." value={values.currentPrice} onChange={v => set('currentPrice', v)}/>
    </div>
  </>;
}

function DetailingResults({r}) {
  const market = r.service === 'full' ? detailingMarket.full[r.size] : detailingMarket[r.service];
  return <>
    <Results rows={[['Charge the customer', whole(r.price)], ['Profit on this job', money(r.profit)], ['Lowest price before you lose money', money(r.minimum)], ['You keep per hour if you do the work', money(r.ownerPerHour)]]}/>
    <PriceCheck current={r.current} minimum={r.minimum}/>
    <div className="tool-table-wrap"><table>
      <caption>Your price list for this service and condition</caption>
      <thead><tr><th scope="col">Vehicle</th><th scope="col">Hours</th><th scope="col">Price</th></tr></thead>
      <tbody>{r.priceList.map(row => <tr key={row.id}><th scope="row">{row.label}</th><td>{Number(row.workHours.toFixed(2))}</td><td>{whole(row.price)}</td></tr>)}</tbody>
    </table></div>
    <p className="profit-tool-note">Market check: Autotrader lists this kind of detail from about {whole(market)}{r.service === 'full' ? ' for this vehicle size' : ''}. Prices in your town may be higher or lower.</p>
    <Breakdown caption="Where the price goes" rows={[['Labor, including drive time', money(r.labor)], ['Products', money(r.products)], ['Travel', money(r.travel)], ['Overhead', money(r.overhead)], ['Card fee', money(r.fee)], ['Profit', money(r.profit)]]}/>
  </>;
}

function VendingInputs({values, set}) {
  return <>
    <h3 className="profit-tool-subhead">Sales</h3>
    <div className="tool-inputs">
      <Field id="vm-machines" label="Number of machines" help="Machines with similar sales on the same route." step="1" min="1" value={values.machines} onChange={v => set('machines', v)}/>
      <Field id="vm-items" label="Items sold per day, per machine" help="Not sure? Count people on site and test a low number." step="1" value={values.itemsPerDay} onChange={v => set('itemsPerDay', v)}/>
      <Field id="vm-days" label="Selling days per month" help="30 if open daily, about 22 for a weekday office." step="1" value={values.days} onChange={v => set('days', v)}/>
      <Field id="vm-price" label="Average selling price ($)" value={values.price} onChange={v => set('price', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Cost of each sale</h3>
    <div className="tool-inputs">
      <Field id="vm-cost" label="Average product cost ($)" help="Case price ÷ items in the case." value={values.itemCost} onChange={v => set('itemCost', v)}/>
      <Field id="vm-waste" label="Expired and lost stock (% of product cost)" value={values.waste} onChange={v => set('waste', v)}/>
      <Field id="vm-commission" label="Location commission (% of sales)" help="Often 5%–25%. Enter 0 if the location takes nothing." value={values.commission} onChange={v => set('commission', v)}/>
      <Field id="vm-card-share" label="Sales paid by card or phone (%)" step="1" value={values.cardShare} onChange={v => set('cardShare', v)}/>
      <Field id="vm-card-fee" label="Card fee (%)" help="5.95% is a common Nayax rate. Check your contract." value={values.cardFee} onChange={v => set('cardFee', v)}/>
      <Field id="vm-tax" label="Sales tax inside your price (%)" help="Vending prices often include it. Enter 0 if your items are exempt." value={values.salesTax} onChange={v => set('salesTax', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Monthly running costs</h3>
    <div className="tool-inputs">
      <Field id="vm-reader" label="Card reader plan per machine ($)" value={values.readerFee} onChange={v => set('readerFee', v)}/>
      <Field id="vm-other" label="Repairs, insurance and permits per machine ($)" value={values.otherMonthly} onChange={v => set('otherMonthly', v)}/>
      <Field id="vm-trips" label="Restock trips per month" step="1" value={values.trips} onChange={v => set('trips', v)}/>
      <Field id="vm-miles" label="Miles per trip" help="Round trip for the whole route." step="1" value={values.milesPerTrip} onChange={v => set('milesPerTrip', v)}/>
      <Field id="vm-mile-cost" label="Vehicle cost per mile ($)" help="0.765 is the IRS business rate for 2027." step="0.005" value={values.mileCost} onChange={v => set('mileCost', v)}/>
      <Field id="vm-hours" label="Your hours per trip" help="Shopping, driving, filling and counting cash." step="0.25" value={values.hoursPerTrip} onChange={v => set('hoursPerTrip', v)}/>
      <Field id="vm-pay" label="What an hour of your time is worth ($)" value={values.hourlyPay} onChange={v => set('hourlyPay', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Start-up money</h3>
    <div className="tool-inputs">
      <Field id="vm-startup" label="Start-up cost per machine ($)" help="Machine, card reader, delivery and first stock." value={values.startup} onChange={v => set('startup', v)}/>
    </div>
  </>;
}

function VendingResults({r}) {
  return <>
    <Results rows={[['Profit per month', money(r.profit)], ['Profit after paying for your time', money(r.afterTime)], ['Profit margin', pct(r.margin)], ['Time to earn back the start-up cost', monthsText(r.paybackMonths)]]}/>
    {r.perItem > 0
      ? <p className="profit-tool-note">Each item sold leaves <strong>{money(r.perItem)}</strong>. You need about <strong>{oneDecimal(r.breakEvenPerDay)} sales a day</strong> per machine to cover running costs, and {oneDecimal(r.breakEvenWithTimePerDay)} a day to pay for your time as well.</p>
      : <p className="profit-tool-note" role="status">Each item costs more than it brings in after commission and fees, so more sales will not help. Raise the price or find cheaper stock.</p>}
    <div className="tool-table-wrap"><table>
      <caption>What if the location sells less or more?</caption>
      <thead><tr><th scope="col">Items a day</th><th scope="col">Sales</th><th scope="col">Profit</th></tr></thead>
      <tbody>{r.scenarios.map((row, index) => <tr key={index}><th scope="row">{Number(row.itemsPerDay.toFixed(1))}</th><td>{whole(row.sales)}</td><td>{money(row.profit)}</td></tr>)}</tbody>
    </table></div>
    <Breakdown caption="Your month" rows={[['Sales', money(r.sales)], ['Product cost', money(r.product)], ['Expired and lost stock', money(r.waste)], ['Location commission', money(r.commission)], ['Card fees and reader plan', money(r.cardFees + r.readers)], ['Repairs, insurance and permits', money(r.other)], ['Travel', money(r.travel)], ['Profit', money(r.profit)], ['Profit per year', money(r.yearly)]]}/>
  </>;
}

const tierOptions = Object.entries(cakeServings).map(([id, tier]) => [id, tier.label]);

function CakeInputs({values, set}) {
  return <>
    <h3 className="profit-tool-subhead">Size</h3>
    <div className="tool-inputs">
      <Choice id="ck-tier1" label="Cake or bottom tier" value={values.tier1} onChange={v => set('tier1', v)} options={tierOptions}/>
      <Choice id="ck-tier2" label="Second tier" value={values.tier2} onChange={v => set('tier2', v)} options={[['', 'None'], ...tierOptions]}/>
      <Choice id="ck-tier3" label="Third tier" value={values.tier3} onChange={v => set('tier3', v)} options={[['', 'None'], ...tierOptions]}/>
      <Choice id="ck-slice" label="Slice size" help="Party slices are bigger, so the cake feeds fewer people." value={values.slice} onChange={v => set('slice', v)} options={[['party', 'Party, 1½ × 2 in'], ['wedding', 'Wedding, 1 × 2 in']]}/>
    </div>
    <h3 className="profit-tool-subhead">Your time</h3>
    <div className="tool-inputs">
      <Field id="ck-bake" label="Baking and filling (hours)" help="Hands-on time, not oven time." step="0.25" value={values.bakeHours} onChange={v => set('bakeHours', v)}/>
      <Field id="ck-decorate" label="Decorating (hours)" step="0.25" value={values.decorateHours} onChange={v => set('decorateHours', v)}/>
      <Field id="ck-admin" label="Shopping, messages and cleanup (hours)" step="0.25" value={values.adminHours} onChange={v => set('adminHours', v)}/>
      <Field id="ck-rate" label="Your hourly pay ($)" help="BLS median for bakers: $17.86 an hour (May 2025)." value={values.laborRate} onChange={v => set('laborRate', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Costs</h3>
    <div className="tool-inputs">
      <Field id="ck-ingredients" label="Ingredients ($)" help="Only what this cake uses, including frosting and fillings." value={values.ingredients} onChange={v => set('ingredients', v)}/>
      <Field id="ck-packaging" label="Board, box, dowels and toppers ($)" value={values.packaging} onChange={v => set('packaging', v)}/>
      <Field id="ck-overhead" label="Overhead per cake ($)" help="Power, insurance, permits, tools and website ÷ cakes per month." value={values.overhead} onChange={v => set('overhead', v)}/>
      <Field id="ck-miles" label="Delivery miles, round trip" help="Enter 0 for pickup." step="1" value={values.miles} onChange={v => set('miles', v)}/>
      <Field id="ck-mile-cost" label="Vehicle cost per mile ($)" help="0.765 is the IRS business rate for 2027." step="0.005" value={values.mileCost} onChange={v => set('mileCost', v)}/>
      <Field id="ck-drive" label="Delivery and setup time (hours)" step="0.25" value={values.driveHours} onChange={v => set('driveHours', v)}/>
    </div>
    <h3 className="profit-tool-subhead">Profit and fees</h3>
    <div className="tool-inputs">
      <Field id="ck-margin" label="Target profit margin (%)" help="Profit left for the business after you are paid." value={values.margin} onChange={v => set('margin', v)}/>
      <Field id="ck-fee" label="Card fee (%)" help="Square invoice: 3.3% + $0.30. Enter 0 for cash." value={values.feeRate} onChange={v => set('feeRate', v)}/>
      <Field id="ck-fee-fixed" label="Fixed card fee ($)" value={values.feeFixed} onChange={v => set('feeFixed', v)}/>
      <Field id="ck-current" label="Price you had in mind ($, optional)" help="See what you would really earn per hour." value={values.currentPrice} onChange={v => set('currentPrice', v)}/>
    </div>
  </>;
}

function CakeResults({r}) {
  return <>
    <Results rows={[['Charge for this cake', whole(r.price)], ['Price per serving', money(r.perServing)], ['Servings', String(r.servings)], ['Lowest price before you lose money', money(r.minimum)]]}/>
    <PriceCheck current={r.current} minimum={r.minimum}>{r.current?.hourly !== null && r.current?.hourly !== undefined && <>You would really earn <strong>{money(r.current.hourly)} an hour</strong>, not {money(r.laborRate)}.</>}</PriceCheck>
    <p className="profit-tool-note">This cake serves {r.party} party slices or {r.wedding} wedding slices, using Wilton’s guide for cakes 3 to 6 inches high. It takes {hoursText(r.hours)} of your time.</p>
    <Breakdown caption="Where the price goes" rows={[['Your pay', money(r.labor)], ['Ingredients', money(r.ingredients)], ['Packaging', money(r.packaging)], ['Overhead', money(r.overhead)], ['Delivery mileage', money(r.delivery)], ['Card fee', money(r.fee)], ['Profit', money(r.profit)]]}/>
  </>;
}

export const nicheInputs = {detailing:DetailingInputs, vending:VendingInputs, cake:CakeInputs};
export const nicheResults = {detailing:DetailingResults, vending:VendingResults, cake:CakeResults};
