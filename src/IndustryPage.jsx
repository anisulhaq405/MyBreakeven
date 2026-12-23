import './calculator-aside.css';
import GscCalculatorReview from './GscCalculatorReview.jsx';
import {industryQuickAnswers} from './industryQuickAnswers.js';
import AgencyDetailedCalculator from './AgencyDetailedCalculator.jsx';
import AgencyDetailedMethod from './AgencyDetailedMethod.jsx';
import LandscapingDetailedCalculator from './LandscapingDetailedCalculator.jsx';
import LandscapingDetailedMethod from './LandscapingDetailedMethod.jsx';
import CleaningDetailedCalculator from './CleaningDetailedCalculator.jsx';
import CleaningDetailedMethod from './CleaningDetailedMethod.jsx';
import EcommerceDetailedCalculator from './EcommerceDetailedCalculator.jsx';
import EcommerceDetailedMethod from './EcommerceDetailedMethod.jsx';
import {titledFeatureImage} from './featureTitleCovers.js';
import {topicFeatureImageFor} from './topicFeatureImages.js';
import LandscapingTargetGuide from './LandscapingTargetGuide.jsx';
import { useEditedResultTracking } from './useProductTracking';
import { responsiveFeatureProps } from './responsiveFeatureImages.js';
import { RestaurantExamples, RestaurantResultGuide, RestaurantPlanOptions } from './RestaurantPlanning.jsx';
import { restaurantFieldHelp } from './restaurantExamples.js';
import { industryPages, industryInputGuidance, industryFieldHelp, industryCalculatorFaq } from './industryCalculatorContent.js';
export { industryPages } from './industryCalculatorContent.js';
import { AgencyClusterLink } from './ClusterLinks.jsx';
import { EcommerceClusterLink } from './ClusterLinks.jsx';
import { PhotographyClusterLink } from './ClusterLinks.jsx';
import { RestaurantClusterLink } from './ClusterLinks.jsx';
import { SalonClusterLink } from './ClusterLinks.jsx';
import { MobileDetailingClusterLink } from './ClusterLinks.jsx';
import { LandscapingClusterLink } from './ClusterLinks.jsx';
import { CleaningClusterLink } from './ClusterLinks.jsx';
import { createCalculatorUseTracker, trackProductEvent } from "./productAnalytics";
import { EcommerceExamples, EcommerceResultGuide, EcommercePlanOptions } from './EcommercePlanning.jsx';
import { ecommerceFieldHelp } from './ecommerceExamples.js';
const salonPlanningSection = {"heading": "Test salon appointments against productive chair hours", "text": "Use complete appointment worker-hours and actual available productive time. Suppose a salon needs $6,000 contribution each month and leaves $60 per appointment. It needs 100 appointments. If each requires 1.5 delivery hours, that is 150 hours of work. A plan with only 135 productive hours has capacity for 90 whole appointments and does not fit the target.\n\nRetail purchases can add contribution, but they should not be treated as extra chair appointments. Model the service mix and product economics consistently. No-shows can consume reserved time without producing the planned paid service. Track cancellations and rebooked slots rather than assuming every diary entry creates revenue.\n\nOwner pay remains explicit in the monthly amount to cover. A booth-rental arrangement and an employee-service arrangement have different revenue and cost boundaries; avoid mixing their fields. The calculator shows an assumption-based capacity and contribution test, not a guarantee of appointment demand or salon profitability.", "question": "Does a full diary prove the salon covers its costs?", "answer": "No. Entries can include unpaid gaps, no-shows and services with different contribution. Compare paid delivered appointments, their costs and productive hours with the monthly requirement."};
import { toolThemes } from './toolThemes.js';
import './tool-themes.css';
import './industry-quick-answer.css';
import React, { useMemo, useState } from "react";
import { ArrowRight, BarChart3, CheckCircle2, ShieldCheck } from "lucide-react";
import { stageCalculatorPlan } from "./calculatorTransfer";
import { calculate } from "./engine";
import { fieldLabels, industries } from "./industries";
import CostBuilder from "./CostBuilder";
import { builtFields } from "./costBuilder";



const operationalLinks = {"cleaning": ["cleaning-contract-profit-calculator", "Cleaning Contract Profit Calculator"], "landscaping": ["lawn-route-profit-calculator", "Lawn Route Profit Calculator"], "detailing": ["detailing-chemical-cost-calculator", "Detailing Chemical Cost Calculator"], "salon": ["hair-color-product-cost-calculator", "Hair Color Product Cost Calculator"], "ecommerce": ["ecommerce-return-cost-calculator", "Ecommerce Return Cost Calculator"]};

const industryGuideSlugs = {
  cleaning: "cleaning-business-break-even", landscaping: "landscaping-break-even",
  photography: "photography-business-break-even", agency: "agency-break-even",
  detailing: "mobile-detailing-break-even", ecommerce: "ecommerce-break-even",
  restaurant: "restaurant-break-even", salon: "salon-break-even",
};

const money = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);


function IndustryQuickCalculator({ industry, industryKey }) {
  const [values, setValues] = useState(() => ({ ...industry.values }));
  const result = useMemo(() => calculate(values), [values]);
  const [recordCalculatorUse] = useState(() => createCalculatorUseTracker());
  const [hasEdited, setHasEdited] = useState(false);
  const [activeExample, setActiveExample] = useState('');
  const fields = fieldLabels(industry);
  const [transferError, setTransferError] = useState("");
  useEditedResultTracking(industryKey, values, result.valid, hasEdited, recordCalculatorUse);

  return <section className="industry-quick-calculator" id={['ecommerce','cleaning','landscaping','agency'].includes(industryKey) ? 'industry-quick-estimate' : 'industry-calculator'} aria-labelledby="industry-calculator-title">
    <div className="industry-quick-intro">
      <span>TRY YOUR OWN NUMBERS · USD</span>
      <h2 id="industry-calculator-title">Calculate your {(industry.short === "Agencies" ? "Agency" : industry.short).toLowerCase()} break-even point</h2>
      <p>Replace the example inputs below. Results update in your browser as you type. Enter monthly totals for overhead, owner pay and target profit; enter direct costs per {industry.singular} separately.</p>
    </div>
    {industryKey === 'ecommerce' && <EcommerceExamples activeId={activeExample} onLoad={example => {
      setValues({ ...example.values });
      setActiveExample(example.id);
      setHasEdited(false);
      setTransferError('');
      trackProductEvent('calculator_example_load', industryKey);
    }} />}
    {industryKey === 'restaurant' && <RestaurantExamples activeId={activeExample} onLoad={example => {
      setValues({ ...example.values }); setActiveExample(example.id); setHasEdited(false); setTransferError('');
      trackProductEvent('calculator_example_load', industryKey);
    }} />}
    <div className="industry-quick-fields">
      {fields.map(([label, key, suffix, options = {}]) => <label key={key}>
        <span>{label}</span>
        <span className="industry-quick-control">
          {suffix === "$" && <b aria-hidden="true">$</b>}
          <input type="number" inputMode="decimal" min={options.min ?? 0} max={options.max} step={options.step ?? "0.01"} value={values[key]} onChange={event => {
            const value = event.target.value;
            recordCalculatorUse(industryKey);
            setHasEdited(true);
            setTransferError('');
            setValues(current => {
            const next = { ...current, [key]: value };
            if (builtFields.includes(key)) delete next.costBuilder;
            return next;
          }); }} aria-invalid={values[key] === ""} aria-describedby={`industry-help-${key}`} />
          {suffix && suffix !== "$" && <b aria-hidden="true">{suffix}</b>}
        </span>
        <small id={`industry-help-${key}`}>{industryKey === 'ecommerce' ? ecommerceFieldHelp[key] || industryFieldHelp[key] : industryKey === 'restaurant' ? restaurantFieldHelp[key] || industryFieldHelp[key] : industryFieldHelp[key]}</small>
      </label>)}
    </div>
    <CostBuilder industryKey={industryKey} input={values} onApply={patch => { recordCalculatorUse(industryKey); setHasEdited(true); setTransferError(''); setValues(current => ({ ...current, ...patch })); }} />
    {result.valid ? <div className="industry-quick-results" aria-live="polite">
      <div><span>Contribution per {industry.singular}</span><strong>{money(result.contribution)}</strong></div>
      <div><span>Whole {industry.unit} for your target</span><strong>{result.wholeJobs.toLocaleString("en-US")}</strong></div>
      <div><span>Monthly sales at that volume</span><strong>{money(result.practicalRevenue)}</strong></div>
      <p>The whole-unit target needs approximately {result.practicalLeads.toLocaleString("en-US")} {['ecommerce', 'restaurant'].includes(industryKey) ? 'qualified visits or inquiries (using the same basis as your conversion input)' : 'inquiries'} at your assumed conversion rate. This is a planning requirement, not a demand forecast.</p>
      <p>At these assumptions, estimated delivery capacity is {result.wholeCapacity.toLocaleString("en-US")} whole {industry.unit} per month. {result.wholeCapacity < result.wholeJobs ? "The current capacity is below the required volume." : "The estimated capacity covers the required volume."} These are planning estimates, not a sales forecast.</p>
    </div> : <p className="industry-quick-error" role="status">{result.message}</p>}
    {industryKey === 'cleaning' && <aside className="tool-related"><h3>Build a monthly cleaning or janitorial budget</h3><p>Use the <a href="/resources/cleaning-business-budget-template/">monthly cleaning and janitorial budget workbook</a> to compare completed visits, all paid payroll, overhead and owner pay with actual results. The workbook treats entered monthly payroll as committed; this calculator uses direct labor per completed job. Reconcile those costs once before comparing targets. Opening the workbook resource does not transfer your inputs.</p></aside>}
    {industryKey === 'landscaping' && <aside className="tool-related"><h3>Compare the target with completed-job capacity</h3><p><a href="/blogs/landscaping-break-even/#landscaping-20-scenarios">Review 20 transparent job-contribution and monthly-funding scenarios</a>. The guide shows why a higher contribution can still leave a whole-job capacity gap. These are separate fictional inputs; opening the guide does not transfer your current plan.</p></aside>}
    {industryKey === 'ecommerce' && <EcommerceResultGuide input={values} result={result} />}
    {industryKey === 'restaurant' && <RestaurantResultGuide input={values} result={result} />}
    <div className="industry-quick-actions">
      <button type="button" onClick={() => { setValues({ ...industry.values }); setActiveExample(''); setHasEdited(false); setTransferError(''); }}>Reset example</button>
      <a href={`/?industry=${industryKey}&from=industry#calculator`} onClick={event => {
        let saved = false;
        try { saved = stageCalculatorPlan(industryKey, values, window.sessionStorage); } catch { /* Storage can be disabled. */ }
        if (saved) trackProductEvent("calculator_continue", industryKey);
        if (!saved) {
          event.preventDefault();
          setTransferError(result.valid ? "Your browser could not carry these inputs. Allow session storage or keep using this calculator; your edited numbers are still here." : "Correct the inputs above before continuing with this plan.");
        }
      }}>Continue with these numbers in the full calculator <ArrowRight /></a>
    </div>
    {transferError && <p className="industry-quick-error" role="status">{transferError}</p>}
    {industryKey === 'ecommerce' && <><EcommercePlanOptions /><aside className="tool-related"><h3>See a founder planning experience</h3><p><a href="/resources/daily-outfitter-founder-case-study/">Daily Outfitter founder case study</a>: recalled costs, a current reconstruction and clearly labelled reported outcomes. This is the founder’s own business, not an independent customer testimonial.</p></aside></>}
    {industryKey === 'restaurant' && <RestaurantPlanOptions />}
  </section>;
}

function IndustryQuickAnswer({industryKey}) {
  const a = industryQuickAnswers[industryKey];
  if (!a) return null;
  return <section className="industry-quick-answer" id="quick-answer" aria-labelledby="industry-quick-answer-title"><div>
    <h2 id="industry-quick-answer-title">Quick answer: {a.question}</h2>
    <p>{a.formula}</p>
    <p><strong>Worked example with this page's starting inputs (USD):</strong></p>
    <ul>{a.rows.map(([label, value]) => <li key={label}>{label}: <strong>{value}</strong></li>)}</ul>
    <p>{a.note}</p>
    {a.source && <p><a href={a.source[0]}>Official wage check</a>: {a.source[1]}</p>}
    {a.link && <p>{a.link[2]} <a href={a.link[0]}>{a.link[1]}</a>.</p>}
  </div></section>;
}

export default function IndustryPage({ slug }) {
  const page = industryPages[slug];
  if (!page) return null;
  const industry = industries[page.key];
  const example = calculate(industry.values);
  return (
    <div className="industry-tool-theme" style={toolThemes[page.key]}>
      {page.key === "agency" && <AgencyClusterLink />}{page.key === "ecommerce" && <EcommerceClusterLink />}{page.key === "photography" && <PhotographyClusterLink />}{page.key === "restaurant" && <RestaurantClusterLink />}{page.key === "salon" && <SalonClusterLink />}{page.key === "cleaning" && <CleaningClusterLink />}{page.key === "landscaping" && <LandscapingClusterLink />}{page.key === "detailing" && <MobileDetailingClusterLink />}<section className="industry-hero">
        <div>
          <span>FREE INDUSTRY CALCULATOR</span>
          <h1>{page.title}</h1>
          <p>{page.lead}</p>
          <a className="page-button industry-cta" href="#industry-calculator">Use the free calculator <ArrowRight /></a>
        </div>
        {page.key === 'agency' ? <aside><small>RETAINERS, PEOPLE &amp; PIPELINE</small><strong>Fund the clients. Check the delivery hours.</strong><span>Separate payroll, owner time and one-time acquisition. Compare an agency, a freelancer and a scope-creep scenario.</span><div><b>Free detailed plan</b> · no account needed</div><a href="#industry-calculator">Build the agency plan →</a></aside> : page.key === 'restaurant' ? <aside>
          <small>PLAN YOUR NEXT SERVICE</small><strong>Busy service. Enough contribution?</strong>
          <span>Preview dine-in, direct takeaway and delivery-app examples, then test your own food costs, fees and worker-hours.</span>
          <div><b>Free calculation</b> · no account needed</div><a href="#restaurant-channel-examples">Explore the three channel examples →</a>
        </aside> : page.key === 'landscaping' ? <aside><small>JOBS, ROUTES &amp; SEASONS</small><strong>A full calendar is not the same as a funded year.</strong><span>Separate materials, crew travel, machine use and owner time. Compare calendar-month targets with seasonal recovery.</span><div><b>Free detailed plan</b> · no account needed</div><a href="#industry-calculator">Check the job and the season →</a></aside> : page.key === 'cleaning' ? <aside><small>VISITS, PEOPLE &amp; ROUTES</small><strong>Cover costs. Fund the owner. Check the hours.</strong><span>Separate employee pay, owner time and recurring clients before setting a monthly cleaning target.</span><div><b>Free detailed plan</b> · no account needed</div><a href="#industry-calculator">Check your crew and client plan →</a></aside> : page.key === 'ecommerce' ? <aside>
          <small>START WITH YOUR PRODUCT</small>
          <strong>One order. A clear monthly target.</strong>
          <span>Choose jewellery, ceramics, clothing or art prints, then enter your own costs and making time.</span>
          <div><b>Free calculation</b> · no account needed</div>
          <div><b>Transparent examples</b> · illustrative USD inputs</div>
          <a href="#ecommerce-product-examples">Explore the four product examples →</a>
        </aside> : <aside>
          <small>EXAMPLE MODEL</small>
          <strong>{money(example.revenue)}</strong>
          <span>sample revenue target including owner pay and profit, before rounding up to whole {industry.unit}</span>
          <div><b>{example.jobs.toFixed(2)}</b> {industry.unit} required</div>
          <div><b>{example.wholeCapacity}</b> whole {industry.unit} capacity</div>
        </aside>}
      </section>
      <div className="calc-pair industry-pair">
      <figure className="industry-tool-feature"><img src={(topicFeatureImageFor(`calculators/${Object.keys(industryPages).find(key=>industryPages[key].key===page.key)}`)?.image || titledFeatureImage(Object.keys(industryPages).find(key=>industryPages[key].key===page.key),`/images/tools/${page.key}-break-even-feature-20261016.webp`,'calculator'))} {...responsiveFeatureProps((topicFeatureImageFor(`calculators/${Object.keys(industryPages).find(key=>industryPages[key].key===page.key)}`)?.image || titledFeatureImage(Object.keys(industryPages).find(key=>industryPages[key].key===page.key),`/images/tools/${page.key}-break-even-feature-20261016.webp`,'calculator')))} alt={topicFeatureImageFor(`calculators/${Object.keys(industryPages).find(key=>industryPages[key].key===page.key)}`)?.alt || `${industry.short} break-even planning: direct costs, contribution, monthly sales target and working capacity.`} width="1200" height="675" decoding="async"/><figcaption>{page.key === 'agency' ? 'An agency' : `A ${industry.short.toLowerCase()}`} planning model: use your own price, costs and delivery capacity.</figcaption></figure>
      <IndustryQuickAnswer industryKey={page.key}/>
      </div>

      <nav className="tool-guide-nav industry-page-nav" aria-label="Calculator page sections"><a href="#industry-calculator">Calculator</a><a href="#input-records">Input records</a>{page.key === 'landscaping' && <a href="#landscaping-target-check">Price and capacity examples</a>}<a href={page.key === 'agency' ? '#agency-detailed-method' : page.key === 'landscaping' ? '#landscaping-detailed-method' : page.key === 'cleaning' ? '#cleaning-detailed-method' : page.key === 'ecommerce' ? '#ecommerce-detailed-method' : '#calculation-method'}>Formula</a><a href="#industry-questions">FAQs</a></nav>
      {page.key === 'agency' ? <AgencyDetailedCalculator><IndustryQuickCalculator key={page.key} industry={industry} industryKey={page.key}/></AgencyDetailedCalculator> : page.key === 'landscaping' ? <LandscapingDetailedCalculator><IndustryQuickCalculator key={page.key} industry={industry} industryKey={page.key}/></LandscapingDetailedCalculator> : page.key === 'cleaning' ? <CleaningDetailedCalculator><IndustryQuickCalculator key={page.key} industry={industry} industryKey={page.key}/></CleaningDetailedCalculator> : page.key === 'ecommerce' ? <EcommerceDetailedCalculator><IndustryQuickCalculator key={page.key} industry={industry} industryKey={page.key}/></EcommerceDetailedCalculator> : <IndustryQuickCalculator key={page.key} industry={industry} industryKey={page.key}/>}
      <section className="industry-content">
      {page.key === 'agency' && <AgencyDetailedMethod/>}
      {page.key === 'landscaping' && <GscCalculatorReview kind="landscaping"/>}{page.key === 'landscaping' && <LandscapingDetailedMethod/>}
      {page.key === 'cleaning' && <CleaningDetailedMethod/>}
      {page.key === 'ecommerce' && <EcommerceDetailedMethod/>}
      {page.key === 'landscaping' && <><p className="industry-copy">The existing price and capacity examples below use the quick model. The detailed seasonal comparison above uses its own entered costs and earning-month assumptions.</p><LandscapingTargetGuide /></>}
      {page.key === 'cleaning' && <section className="industry-copy" id="residential-commercial-break-even">
        <h2>Residential visits vs commercial cleaning contracts</h2>
        <p>Use one billing unit at a time. A $150 house cleaning visit with $90 of job-linked costs contributes $60. With $3,000 in monthly overhead, you need 50 completed visits. At four crew-hours per visit, reserve 200 productive crew-hours.</p>
        <p>A $1,200 monthly commercial contract with $900 of monthly delivery costs contributes $300. The same overhead requires 10 comparable active contracts. At 24 crew-hours per contract each month, reserve 240 crew-hours. Collecting an invoice late can still create a payroll cash gap.</p>
        <p>For a mixed plan, add total residential contribution and total commercial contribution and compare that sum with monthly overhead. Combine the crew-hours separately. <a href="/calculators/cleaning-contract-profit-calculator/">Check one contract’s margin</a> before counting it in the monthly plan.</p>
      </section>}
      {page.key === 'salon' && <section className="industry-copy" id="salon-capacity-check">
        <h2>Can the salon fill the appointments it needs to break even?</h2>
        <p>If $6,000 of monthly fixed costs needs 100 completed appointments at $60 contribution each, a 90% show rate implies 112 booked appointments. At 75 occupied stylist minutes per booking, allow 140 bookable stylist-hours. With 130 bookable hours available, the diary is short by 10 hours under these assumptions.</p>
        <p>Use the actual service mix and count time reserved for missed appointments if those slots stay empty. <a href="/blogs/salon-clients-per-day-break-even/">Translate monthly appointments into a daily salon target</a>.</p>
      </section>}
      <section className="industry-copy" id="input-records"><h2>Gather the records for your {industry.short.toLowerCase()} plan</h2><p>Use one consistent completed-sale unit and reporting period. Replace illustrative defaults with records you can reconcile.</p><div className="tool-table-wrap"><table><caption>Input records and cost boundaries</caption><thead><tr><th scope="col">Input group</th><th scope="col">Record to use</th><th scope="col">Boundary to check</th></tr></thead><tbody>{industryInputGuidance[page.key].records.map(row=><tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody></table></div><p>{industryInputGuidance[page.key].pitfall}</p></section>
        <div className="industry-copy"><h2>Check the next business decision</h2><p>{page.key === "ecommerce" ? <a href="/calculators/break-even-roas-calculator/">Calculate break-even ad returns after order costs and fees</a> : page.key === "agency" || page.key === "photography" ? <a href="/calculators/hourly-rate-calculator/">Calculate a billing rate from income and billable hours</a> : <a href="/calculators/discount-break-even-calculator/">Check how many extra sales a discount needs</a>} before changing your plan. {page.key === "agency" && <>Use the <a href="/calculators/employee-cost-calculator/">employee cost calculator</a> to budget employer costs and productive hours, keeping the same payroll once in this monthly plan. </>}{["agency","cleaning"].includes(page.key) && <>Check customer collections and payroll dates in the <a href="/calculators/cash-flow-forecast-template/">13-week cash flow forecast</a>. </>}Use the <a href="/calculators/cash-runway-calculator/">cash runway calculator</a> to compare available cash with expected receipts and payments.</p><div className="industry-related-tools">{operationalLinks[page.key] && <aside className="tool-related"><p>Check a specific cost decision: <a href={`/calculators/${operationalLinks[page.key][0]}/`}>{operationalLinks[page.key][1]}</a>.</p></aside>}{page.key === 'salon' && <aside className="tool-related"><p>Measure repeat-visit economics with the <a href="/calculators/salon-rebooking-calculator/">salon rebooking calculator</a>, then separate missed revenue from contribution using the <a href="/calculators/salon-no-show-profit-loss-calculator/">no-show profit loss calculator</a>.</p></aside>}{page.key === 'detailing' && <aside className="tool-related"><p>Compare nearby and distant jobs with the <a href="/calculators/mobile-detailing-travel-profit-calculator/">mobile detailing travel profit calculator</a> before accepting a lower hourly return.</p></aside>}</div></div>
        <div className="industry-copy">
          <span>INDUSTRY-SPECIFIC UNIT ECONOMICS</span>
          <h2>What this {(industry.short === "Agencies" ? "Agency" : industry.short).toLowerCase()} break-even analysis includes</h2>
          <p>This model calculates contribution per {industry.singular} after {page.costs}. It then determines the exact volume and revenue required to cover monthly operating overhead, owner compensation and an optional target profit.</p>
          <p>Because a financial target is useful only when the business can deliver it, MyBreakeven also compares required volume with productive team hours and estimates the customer inquiries needed at your conversion rate.</p>
        </div>
        <div className="industry-benefits">
          <article><BarChart3 /><h3>Exact financial target</h3><p>See fractional break-even volume, exact revenue and the minimum practical whole-unit target separately.</p></article>
          <article><CheckCircle2 /><h3>Operational feasibility</h3><p>Compare required {industry.unit} with estimated monthly delivery capacity before committing to the plan.</p></article>
          <article><ShieldCheck /><h3>Private and transparent</h3><p>Inputs stay in your browser, while the formula trace explains how each result was calculated.</p></article>
        </div>
        <div className="industry-copy" id="calculation-method">
          <h2>Formula, assumptions and rounding{['ecommerce','cleaning','landscaping','agency'].includes(page.key) ? ' — quick estimate' : ''}</h2>
          <p>Contribution per {industry.singular} = average price minus direct materials, labor, other variable costs, acquisition cost and percentage payment fees. Required monthly {industry.unit} = (operating overhead + owner pay + target profit) divided by contribution per {industry.singular}.</p>
          <p>For a traditional operating break-even calculation, set owner pay and target profit to zero. Keep owner pay if you want the business to cover your compensation, and add profit only when calculating a profit target. The example values are illustrative USD inputs, not industry averages.</p>
          <p>The example contribution is {money(example.contribution)} per {industry.singular}. The exact target is {example.jobs.toFixed(2)} {industry.unit}; rounding up gives {example.wholeJobs.toLocaleString("en-US")} whole {industry.unit} and {money(example.practicalRevenue)} in monthly sales. Costs entered per {industry.singular} must not also be included in monthly overhead.</p>
          <p>Capacity uses team members × weekly hours × 52 / 12 × productive utilization ÷ delivery hours per {industry.singular}. Delivery hours mean total team labor hours per {industry.singular}, including preparation and travel where relevant. Whole-unit capacity rounds down, while required sales round up.</p>
          <p>Inquiry estimates use your assumed conversion rate, not a prediction of demand. For recurring work, count existing customers separately from new customer acquisition. The full calculator supports other currency labels; it does not convert exchange rates.</p>
          <p><a href={`/blogs/${industryGuideSlugs[page.key]}/`}>Read the {industry.short.toLowerCase()} break-even guide</a></p>
          <p><a href="/#methodology">Read the calculation methodology</a> · <a href="/blogs/">Browse business planning guides</a></p>
        </div>
        {page.key === "salon" && <section className="industry-copy"><h2>{salonPlanningSection.heading}</h2>{salonPlanningSection.text.split("\n\n").map(p=><p key={p}>{p}</p>)}<h3>{salonPlanningSection.question}</h3><p>{salonPlanningSection.answer}</p></section>}<div className="industry-faq" id="industry-questions">
          <span>QUESTIONS THIS MODEL ANSWERS</span>
          <h2>{industry.short === "Agencies" ? "Agency" : industry.short} break-even questions</h2>
          {industryCalculatorFaq(page.key).map(([question,answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
        {page.key==='restaurant'&&<aside className="tool-related" id="thai-foods-case-entry"><h2>Thai Foods: a restaurant planning case study</h2><p>Explore the $99 average table bill, the 1,476-bill monthly target and the manager’s reported daily planning workflow.</p><a href="/resources/thai-foods-restaurant-break-even-case-study/">Read the Jacksonville restaurant case study</a></aside>}<section className="industry-copy" id="next-step-checklist"><h2>Review the target before changing your plan</h2><ol><li>Record the entered unit, period and cost boundary alongside the result.</li><li>Compare required whole sales with both capacity and evidence of demand.</li><li>Run a downside case using a lower realized price or higher delivery cost. Add new commitments if the operating range changes.</li><li>Check a dated cash forecast before treating a profitable target as available cash.</li></ol>{industryInputGuidance[page.key].links.map(([label,url])=><p key={url}><a href={url}>{label}</a></p>)}<p>Method and example inputs reviewed {page.key === 'agency' ? 'November 16, 2026' : ['restaurant','salon','photography'].includes(page.key) ? 'December 9, 2026' : ['ecommerce','cleaning','landscaping'].includes(page.key) ? 'November 12, 2026' : 'October 13, 2026'}. <a href="/calculation-methodology/">Calculation methodology</a> · <a href="/editorial-policy/">Editorial standards and corrections</a>. The <a href={page.key === 'agency' ? 'https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars' : ['ecommerce','cleaning','landscaping'].includes(page.key) ? 'https://stripe.com/resources/more/how-to-calculate-the-break-even-point' : 'https://legacy.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point'}>{page.key === 'agency' ? 'OpenStax break-even explanation' : ['ecommerce','cleaning','landscaping'].includes(page.key) ? 'Stripe break-even explanation' : 'SBA break-even explanation'}</a> covers the basic fixed-cost/contribution method; owner pay, profit targets and productive-hour checks are explicit additions in this model.</p></section>
      </section>
    </div>
  );
}
