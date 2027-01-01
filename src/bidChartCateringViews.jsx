// Input forms and results for the janitorial bid, break-even chart and food truck catering calculators (December 24, 2026).
import React from 'react';
import {Breakdown, Field, Results, count, money, pct} from './profitToolParts.jsx';
import {Choice, hoursText, whole} from './nicheToolViews.jsx';
import {janitorialBid, janitorialBuildings} from './janitorialBidEngine.js';
import {breakEvenChart, chartCurrencies} from './breakEvenChartEngine.js';
import {cateringMarket, foodTruckCatering} from './foodTruckCateringEngine.js';
import BreakEvenChart, {cash} from './BreakEvenChart.jsx';

export const bidChartCateringDefaults = {
  janitorial: {building:'office', mainSqft:'16000', mainSpeed:'3500', hallSqft:'3000', hallSpeed:'5000', kitchenSqft:'1000', kitchenSpeed:'1500', fixtures:'16', fixtureMinutes:'3', extraMinutes:'20', visits:'3', crew:'2', wage:'18', burden:'18', supplies:'10', supervisorHours:'4', supervisorWage:'25', floorCare:'2400', overhead:'15', margin:'15', currentPrice:'2400'},
  breakEvenChart: {view:'classic', title:'T-shirt shop, one month', unitName:'shirts', currency:'$', fixed:'3000', price:'24', variable:'9', expected:'260', target:'1500', newPrice:'', maxUnits:''},
  catering: {guests:'100', extraFood:'5', food:'7.50', packaging:'0.75', serviceHours:'2', speed:'80', otherHours:'3', crew:'3', prepHours:'5', wage:'18', payrollTax:'10', miles:'30', mileRate:'0.765', fuel:'40', permit:'0', truckMonthly:'2400', truckDays:'20', cardRate:'3.3', cardFixed:'0.30', margin:'25', minimumGuests:'50', deposit:'50', normalDay:'300', budget:''},
};
export const bidChartCateringCalculators = {janitorial:janitorialBid, breakEvenChart, catering:foodTruckCatering};
export const bidChartCateringPanelTitles = {
  janitorial:['The building and your costs', 'Your monthly bid'],
  breakEvenChart:['Your numbers', 'Your break-even chart'],
  catering:['The event and your costs', 'Your catering quote'],
};

const Table = ({caption, headers, rows}) => <div className="tool-table-wrap"><table><caption>{caption}</caption><thead><tr>{headers.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{rows.map(([first, ...cells]) => <tr key={first}><th scope="row">{first}</th>{cells.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>;
const perFoot = value => value === null ? '—' : '$' + value.toFixed(2);
const fieldFor = (prefix, values, set) => (key, label, help, props) => <Field key={key} id={`${prefix}-${key}`} label={label} help={help} value={values[key]} onChange={v => set(key, v)} {...props}/>;
const TextField = ({id, label, value, onChange, maxLength}) => <label className="tool-field" htmlFor={id}><span>{label}</span><input id={id} type="text" maxLength={maxLength} value={value} onChange={event => onChange(event.target.value)}/></label>;

function JanitorialInputs({values, set}) {
  const field = fieldFor('jb', values, set);
  return <>
    <div className="tool-inputs">
      <Choice id="jb-building" label="Type of building" help="Sets a starting speed and the market check." value={values.building} onChange={id => { set('building', id); set('mainSpeed', String(janitorialBuildings[id].speed)); }} options={Object.entries(janitorialBuildings).map(([id, b]) => [id, b.label])}/>
      {field('visits', 'Visits per week', undefined, {step:'1', min:'1'})}
    </div>
    <h3>Areas to clean</h3>
    <div className="tool-inputs">
      {field('mainSqft', 'Main areas (sq ft)', 'Offices, sales floor, classrooms or warehouse floor.', {step:'1'})}
      {field('mainSpeed', 'Speed there (sq ft per hour)', 'What one cleaner covers in an hour.', {step:'50'})}
      {field('hallSqft', 'Halls, lobby and stairs (sq ft)', undefined, {step:'1'})}
      {field('hallSpeed', 'Speed there (sq ft per hour)', undefined, {step:'50'})}
      {field('kitchenSqft', 'Kitchens and break rooms (sq ft)', undefined, {step:'1'})}
      {field('kitchenSpeed', 'Speed there (sq ft per hour)', undefined, {step:'50'})}
      {field('fixtures', 'Restroom fixtures', 'Count toilets, urinals, sinks and showers.', {step:'1'})}
      {field('fixtureMinutes', 'Minutes per fixture', 'ISSA’s example uses 3 minutes, mopping and mirrors included.', {step:'0.5'})}
      {field('extraMinutes', 'Other minutes per visit', 'Trash to the dumpster, alarm, supply closet.', {step:'5'})}
      {field('crew', 'Cleaners each visit', undefined, {step:'1', min:'1'})}
    </div>
    <h3>Your costs</h3>
    <div className="tool-inputs">
      {field('wage', 'Cleaner pay per hour ($)')}
      {field('burden', 'Payroll taxes and workers’ comp (%)', 'Added on top of pay.', {step:'1'})}
      {field('supplies', 'Supplies per visit ($)', 'Chemicals, cloths, liners. Leave paper out if the client buys it.')}
      {field('floorCare', 'Floor care and yearly jobs ($ per year)', 'Your cost for stripping, waxing, carpets or windows.', {step:'50'})}
      {field('supervisorHours', 'Supervisor hours per month', 'Inspections, client calls, covering absences.', {step:'0.5'})}
      {field('supervisorWage', 'Supervisor pay per hour ($)')}
      {field('overhead', 'Overhead (% of labor)', 'Insurance, office, software, vehicles, sales.', {step:'1'})}
      {field('margin', 'Profit margin you want (%)', undefined, {step:'1'})}
      {field('currentPrice', 'Client’s budget or your price today ($ per month)', 'Optional. Leave blank to skip.')}
    </div>
  </>;
}

function JanitorialResults({r}) {
  return <>
    <Results rows={[['Bid per month', whole(r.price)], ['Contract value per year', whole(r.annual)], ['Price per sq ft per month', perFoot(r.perSqFt)], ['Cleaning time per visit', hoursText(r.visitHours)], ...(r.crew > 1 ? [[`Time on site with ${count(r.crew)} cleaners`, hoursText(r.hoursOnSite)]] : [])]}/>
    <p className="profit-tool-note">Your cost is {money(r.cost)} a month. Below that you lose money. If every visit takes 30 minutes longer than planned, profit goes from {money(r.profit)} to <strong>{money(r.slowProfit)}</strong>.</p>
    {r.current && <p className="profit-tool-note" role="status"><strong>At {whole(r.current.price)} a month:</strong> {r.current.profit >= 0 ? <>you keep {money(r.current.profit)} ({pct(r.current.margin)}).</> : <>you lose {money(-r.current.profit)} a month.</>} {r.current.hoursAllowed < r.visitHours - 0.005 && <>To reach your margin at that price, the work must fit in {hoursText(r.current.hoursAllowed)} a visit. Cut tasks or visits, not only the price.</>}</p>}
    <Table caption="Offer the client a choice of visits" headers={['Visits a week', 'Per month', 'Per sq ft']} rows={r.options.map(o => [o.visitsPerWeek, whole(o.price), perFoot(o.perSqFt)])}/>
    <Table caption="Where the time goes on each visit" headers={['Area', 'Hours']} rows={r.time.map(row => [row.label, row.hours.toFixed(2)])}/>
    <Breakdown caption="Monthly cost and profit" rows={[[`Cleaning labor, ${r.hours.toFixed(1)} hours`, money(r.labor)], ['Supervisor', money(r.supervision)], ['Supplies', money(r.supplies)], ['Floor care and yearly jobs', money(r.floorCare)], ['Overhead', money(r.overhead)], ['Total cost', money(r.cost)], ['Profit', money(r.profit)]]}/>
    {r.market && <p className="profit-tool-note">Market check: ISSA lists {perFoot(r.market.lowRate)} to {perFoot(r.market.highRate)} per sq ft for this type of building, or {whole(r.market.low)} to {whole(r.market.high)} here. It does not say how many visits that covers.</p>}
  </>;
}

function ChartInputs({values, set}) {
  const field = fieldFor('bc', values, set);
  return <>
    <div className="tool-inputs">
      {field('fixed', 'Fixed costs for the period', 'Rent, salaries, software, insurance for one month or year.')}
      {field('price', 'Price per unit')}
      {field('variable', 'Variable cost per unit', 'Materials, packaging, fees for one sale.')}
      {field('expected', 'Units you expect to sell', 'In the same period as the fixed costs.', {step:'1'})}
      {field('target', 'Profit you want', 'In the same period. Use 0 to skip.')}
      {field('newPrice', 'Compare a new price', 'Optional. Adds a dashed line.')}
    </div>
    <h3>How the chart looks</h3>
    <div className="tool-inputs">
      <Choice id="bc-view" label="Chart type" value={values.view} onChange={v => set('view', v)} options={[['classic', 'Break-even chart: sales and costs'], ['profit', 'Profit chart: loss to profit']]}/>
      <TextField id="bc-title" label="Chart title" maxLength={60} value={values.title} onChange={v => set('title', v)}/>
      <TextField id="bc-unit" label="What you sell (plural)" maxLength={20} value={values.unitName} onChange={v => set('unitName', v)}/>
      <Choice id="bc-currency" label="Currency symbol" value={values.currency} onChange={v => set('currency', v)} options={Object.entries(chartCurrencies)}/>
      {field('maxUnits', 'Last unit on the chart', 'Optional. Leave blank for a good fit.', {step:'1'})}
    </div>
  </>;
}

function ChartResults({r}) {
  const show = value => value === null ? '—' : cash(value, r.currency);
  return <>
    <BreakEvenChart r={r}/>
    {r.exact === null && <p className="profit-tool-note" role="status"><strong>There is no break-even point.</strong> The price is not above the variable cost, so more sales never cover the fixed costs. Raise the price or cut the variable cost.</p>}
    {r.exact !== null && r.exact > r.maxUnits && <p className="profit-tool-note" role="status">Break-even is past the end of this chart. Clear “Last unit on the chart” to see it.</p>}
    <Results rows={[['Break-even point', r.units === null ? 'None' : `${count(r.units)} ${r.unitName}`], ['Break-even sales', show(r.breakEvenSales)], ['Each sale adds', show(r.contribution)], [r.expectedPoint.profit < 0 ? 'Loss at expected sales' : 'Profit at expected sales', show(Math.abs(r.expectedPoint.profit))]]}/>
    {r.safety !== null && <p className="profit-tool-note">{r.safety >= 0 ? <>Your sales can fall <strong>{pct(r.safety)}</strong> below plan before you make a loss.</> : <>Your expected sales are below break-even.</>} {r.target > 0 && r.targetUnits !== null && <>To earn {show(r.target)}, sell {count(r.targetUnits)} {r.unitName}.</>}</p>}
    {r.newPrice !== null && <p className="profit-tool-note"><strong>At a price of {show(r.newPrice)}:</strong> {r.newUnits === null ? 'there is no break-even point.' : <>break-even moves to {count(r.newUnits)} {r.unitName}{r.units !== null && r.newUnits !== r.units ? `, ${count(Math.abs(r.newUnits - r.units))} ${r.newUnits > r.units ? 'more' : 'fewer'}` : ''}.</>}</p>}
    <Table caption="Numbers behind the chart" headers={['Units', 'Sales', 'Total cost', 'Profit']} rows={r.rows.filter((_, i) => i % 2 === 0).map(row => [new Intl.NumberFormat('en-US', {maximumFractionDigits: 1}).format(row.units), cash(row.sales, r.currency, 0), cash(row.cost, r.currency, 0), cash(row.profit, r.currency, 0)])}/>
  </>;
}

function CateringInputs({values, set}) {
  const field = fieldFor('fc', values, set);
  return <>
    <h3>The event</h3>
    <div className="tool-inputs">
      {field('guests', 'Guests', undefined, {step:'1', min:'1'})}
      {field('serviceHours', 'Serving time booked (hours)', undefined, {step:'0.5'})}
      {field('speed', 'Guests you can serve per hour', 'Food Truck League: about 80 to 100 when the host pays, 40 to 50 when guests pay.', {step:'5'})}
      {field('miles', 'Round-trip miles', undefined, {step:'1'})}
      {field('permit', 'Event permit or venue fee ($)')}
      {field('budget', 'Host’s budget ($)', 'Optional. Leave blank to skip.')}
    </div>
    <h3>Food</h3>
    <div className="tool-inputs">
      {field('food', 'Food cost per guest ($)', 'Ingredients for one full serving, sides and drink.')}
      {field('packaging', 'Plates, napkins, forks per guest ($)')}
      {field('extraFood', 'Extra food to bring (%)', 'For late guests and second servings.', {step:'1'})}
    </div>
    <h3>Crew</h3>
    <div className="tool-inputs">
      {field('crew', 'People on the truck', 'Count yourself.', {step:'1'})}
      {field('otherHours', 'Drive, set-up and cleanup (hours)', undefined, {step:'0.5'})}
      {field('prepHours', 'Kitchen prep, total hours', 'Shopping and prep before the event.', {step:'0.5'})}
      {field('wage', 'Pay per hour ($)', 'Pay yourself too.')}
      {field('payrollTax', 'Payroll taxes (%)', undefined, {step:'1'})}
    </div>
    <h3>Truck, fees and profit</h3>
    <div className="tool-inputs">
      {field('fuel', 'Propane and generator ($)')}
      {field('mileRate', 'Driving cost per mile ($)', 'IRS rate for 2027: $0.765. Heavy trucks can cost more.', {step:'0.005'})}
      {field('truckMonthly', 'Monthly truck bills ($)', 'Truck payment, insurance, commissary, licenses, phone.')}
      {field('truckDays', 'Days the truck works per month', undefined, {step:'1', min:'1'})}
      {field('cardRate', 'Card fee (%)', 'Square online invoice: 3.3% + 30¢ on the free plan.', {step:'0.1'})}
      {field('cardFixed', 'Card fee, fixed ($)')}
      {field('margin', 'Profit margin you want (%)', undefined, {step:'1'})}
      {field('minimumGuests', 'Smallest event you accept (guests)', 'Sets your minimum charge.', {step:'1'})}
      {field('deposit', 'Deposit (%)', undefined, {step:'5'})}
      {field('normalDay', 'Profit on a normal street day ($)', 'What you give up to do this event.')}
    </div>
  </>;
}

function CateringResults({r}) {
  return <>
    <Results rows={[['Quote for this event', whole(r.price)], ['Price per guest', money(r.perGuest)], ['Your minimum charge', whole(r.minimumCharge)], ['Profit after all costs', money(r.profit)]]}/>
    {r.minimumApplied && <p className="profit-tool-note" role="status">This event is smaller than the {count(r.minimumGuests)} guests you set, so the minimum charge applies.</p>}
    {r.longerThanAsked && <p className="profit-tool-note" role="status"><strong>The line will not fit in {hoursText(r.askedHours)}.</strong> At your speed {count(r.guests)} guests need {hoursText(r.serveHours)}. The quote already pays for that time. A shorter menu or a second truck also helps.</p>}
    <p className="profit-tool-note">{r.betterThanNormal >= 0 ? <>This event earns {money(r.betterThanNormal)} more than your normal day.</> : <>This event earns {money(-r.betterThanNormal)} less than your normal day. Raise the price or keep the street spot.</>} Each extra guest should add about <strong>{money(r.extraGuest)}</strong>.</p>
    {r.budget && <p className="profit-tool-note" role="status"><strong>At a budget of {whole(r.budget.price)}:</strong> {r.budget.profit >= 0 ? <>you keep {money(r.budget.profit)} ({pct(r.budget.margin)}).</> : <>you lose {money(-r.budget.profit)}. You need {money(r.breakEven)} to break even.</>}</p>}
    <Table caption="Same costs, other guest counts" headers={['Guests', 'Quote', 'Per guest']} rows={r.options.map(o => [o.guests, whole(o.price), money(o.perGuest)])}/>
    <Breakdown caption="What the event costs you" rows={[[`Food, ${count(Math.ceil(r.plates - 1e-9))} servings`, money(r.food)], ['Plates and napkins', money(r.packaging)], [`Crew, ${Number(r.crewHours.toFixed(1))} hours`, money(r.labor)], ['Driving', money(r.travel)], ['Propane and generator', money(r.fuel)], ['Permit or venue fee', money(r.permit)], ['Truck bills for the day', money(r.truck)], ['Card fee', money(r.fee)], ['Profit', money(r.profit)]]}/>
    <p className="profit-tool-note">Deposit: {money(r.depositAmount)} now and {money(r.balance)} later. {r.depositCoversFood ? 'The deposit covers the food and plates.' : 'The deposit does not cover the food and plates, so ask for more.'}</p>
    <p className="profit-tool-note">Market check: Best Food Trucks says customers usually pay {whole(cateringMarket.low)} to {whole(cateringMarket.high)} per guest, {money(cateringMarket.average)} on average. For this size, trucks ask for at least {whole(r.usualMinimum.low)}{r.usualMinimum.high ? ` to ${whole(r.usualMinimum.high)}` : ' or more'}.</p>
  </>;
}

export const bidChartCateringInputs = {janitorial:JanitorialInputs, breakEvenChart:ChartInputs, catering:CateringInputs};
export const bidChartCateringResults = {janitorial:JanitorialResults, breakEvenChart:ChartResults, catering:CateringResults};
