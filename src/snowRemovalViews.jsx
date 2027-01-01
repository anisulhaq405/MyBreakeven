// Input form and results for the snow removal price calculator (December 31, 2026).
import React from 'react';
import {Breakdown, Field, Results, money} from './profitToolParts.jsx';
import {Choice, PriceCheck, whole} from './nicheToolViews.jsx';
import {snowDrivewayDefaults, snowLotDefaults, snowPrice} from './snowRemovalEngine.js';

export const snowDefaults = {snow: snowDrivewayDefaults};
export const snowCalculators = {snow: snowPrice};
export const snowPanelTitles = {snow: ['Your snow job', 'Price to charge']};

function Table({caption, headers, rows}) {
  return <div className="tool-table-wrap"><table>
    <caption>{caption}</caption>
    <thead><tr>{headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
    <tbody>{rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
  </table></div>;
}

function SnowInputs({values, set}) {
  const field = ({id, name, ...rest}) => <Field id={id} value={values[name]} onChange={value => set(name, value)} {...rest}/>;
  const lot = values.site === 'lot';
  const pickSite = site => Object.entries(site === 'lot' ? snowLotDefaults : snowDrivewayDefaults).forEach(([key, value]) => set(key, value));
  return <>
    <h3 className="profit-tool-subhead">The job</h3>
    <div className="tool-inputs">
      <Choice id="sn-site" label="What are you clearing?" help="Changing this loads an example." value={values.site} onChange={pickSite} options={[['driveway', 'Home driveway'], ['lot', 'Parking lot']]}/>
      {field({id:'sn-inches', name:'inches', label:'Snow depth (inches)', step:'0.5'})}
      {lot
        ? <>{field({id:'sn-acres', name:'acres', label:'Lot size (acres)', help:'1 acre is 43,560 sq ft.', step:'0.1'})}{field({id:'sn-speed', name:'acresHour', label:'Acres you plow per hour', help:'BOSS Snowplow says 1–2 per truck on mixed lots.', step:'0.1'})}</>
        : field({id:'sn-minutes', name:'minutes', label:'Minutes to clear up to 3 inches', help:'Time one visit. A shovel takes far longer than a plow.', step:'1'})}
      {field({id:'sn-extra', name:'extraTime', label:'Extra time for every 3 inches more (%)', help:'Deep snow needs more passes. Adjust after your first storm.', step:'5'})}
      {field({id:'sn-walk', name:'walkMinutes', label:lot ? 'Sidewalk minutes' : 'Walkway and steps (minutes)', step:'1'})}
      {field({id:'sn-drive', name:'driveMinutes', label:'Drive time to this stop (minutes)', help:'From the last customer, not from home.', step:'1'})}
    </div>
    <h3 className="profit-tool-subhead">Your costs</h3>
    <div className="tool-inputs">
      {field({id:'sn-pay', name:'crewPay', label:'Pay per hour ($)', help:'Your own pay or a worker’s wage plus payroll taxes. For two people, enter both.'})}
      {field({id:'sn-equipment', name:'equipmentHour', label:'Plow or blower cost per hour ($)', help:'Fuel, repairs and wear while clearing.'})}
      {field({id:'sn-miles', name:'miles', label:'Miles to this stop', step:'0.5'})}
      {field({id:'sn-mile', name:'mileCost', label:'Vehicle cost per mile ($)', help:'0.765 is the IRS business rate for 2027.', step:'0.005'})}
      <Choice id="sn-salt" label="Do you spread salt?" value={values.salt} onChange={value => set('salt', value)} options={[['yes', 'Yes'], ['no', 'No']]}/>
      {values.salt === 'yes' && <>
        {!lot && field({id:'sn-salt-area', name:'saltArea', label:'Area you salt (sq ft)', step:'50'})}
        {field({id:'sn-salt-rate', name:'saltRate', label:'Pounds per 1,000 sq ft', help:'Minnesota’s guide uses 0.75–3 lb of dry salt above 15°F.', step:'0.25'})}
        {field({id:'sn-salt-price', name:'saltPrice', label:'Salt price per pound ($)', help:'$200 a ton is $0.10 a pound.'})}
      </>}
    </div>
    <h3 className="profit-tool-subhead">Your season</h3>
    <div className="tool-inputs">
      {field({id:'sn-overhead', name:'seasonOverhead', label:'Fixed costs for the season ($)', help:'Insurance, plow payments, storage, phone and ads.', step:'50'})}
      {field({id:'sn-customers', name:'customers', label:'Customers', step:'1', min:'1'})}
      {field({id:'sn-visits', name:'visits', label:'Visits per customer in a normal winter', step:'1', min:'1'})}
      {field({id:'sn-discount', name:'seasonDiscount', label:'Discount for a seasonal deal (%)', step:'1'})}
      {field({id:'sn-months', name:'months', label:'Seasonal payments', help:'5 means one a month, November to March.', step:'1', min:'1'})}
    </div>
    <h3 className="profit-tool-subhead">Profit and fees</h3>
    <div className="tool-inputs">
      {field({id:'sn-margin', name:'margin', label:'Profit margin (%)', help:'Left for the business after your pay.', step:'1'})}
      {field({id:'sn-fee', name:'feeRate', label:'Card fee (%)', help:'Square invoice: 3.3% + $0.30. Enter 0 for cash.', step:'0.1'})}
      {field({id:'sn-fixed', name:'feeFixed', label:'Fixed card fee ($)'})}
      {field({id:'sn-current', name:'currentPrice', label:'Price you charge now ($, optional)'})}
    </div>
  </>;
}

const minutes = value => `${Math.round(value)} min`;

function SnowResults({r}) {
  const last = r.winters[r.winters.length - 1];
  return <>
    <Results rows={[['Price per visit', whole(r.price)], ['Your cost per visit', money(r.cost)], ['Seasonal price', whole(r.season)], ['Time per visit', minutes(r.minutes)]]}/>
    <PriceCheck current={r.current} minimum={r.minimum}/>
    <p className="profit-tool-note">{whole(r.price)} brings in {money(r.perHour)} for each hour on the job and the road{r.perAcre !== null && <>, or {whole(Math.round(r.perAcre))} an acre</>}. The lowest price that covers your costs is <strong>{money(r.minimum)}</strong>.</p>
    <Table caption="Price by snow depth" headers={['Depth', 'Time', 'Price']} rows={r.depths.map(row => [`${row.inches} inches`, minutes(row.minutes), whole(row.price)])}/>
    <Table caption="Per visit or seasonal? Your profit from one customer" headers={['Visits', 'Per visit', 'Seasonal']} rows={r.winters.map(row => [String(row.visits), money(row.perPush), money(row.seasonal)])}/>
    <p className="profit-tool-note">{r.seasonBreakEven > 0
      ? <>A {whole(r.season)} seasonal deal ({money(r.monthly)} × {r.months} payments) covers up to <strong>{r.seasonBreakEven} visits</strong>. After that you lose money on every trip{last.visits > r.seasonBreakEven && ', so put a visit limit in the contract'}.</>
      : <>This seasonal price does not cover your costs even in a mild winter. Lower the discount or raise the price.</>}</p>
    <Breakdown caption="Where the price goes" rows={[['Pay', money(r.labor)], ['Plow or blower', money(r.equipment)], ['Vehicle', money(r.travel)], ['Salt', money(r.salt)], ['Share of season costs', money(r.overhead)], ['Card fee', money(r.fee)], ['Profit', money(r.profit)]]}/>
  </>;
}

export const snowInputs = {snow: SnowInputs};
export const snowResults = {snow: SnowResults};
