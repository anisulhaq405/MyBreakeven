import { homeFaq as faqs } from "./homeFaq.js";
import React from "react";
import BreakevenReference from "./BreakevenReference.jsx";
import { ArrowRight } from 'lucide-react';
import { CalculatorGroups } from './HomeCalculators.jsx';

const models = [
  ["Cleaning business", "Estimate jobs, contribution margin, team capacity and cleaning leads required each month.", "cleaning-business-break-even-calculator"],
  ["Landscaping and lawn care", "Calculate profitable job volume after labor, materials, fuel, equipment and lead costs.", "landscaping-break-even-calculator"],
  ["Photography studio", "Connect session pricing, editing time, direct costs and booking conversion to break-even.", "photography-business-break-even-calculator"],
  ["Agency and freelancer", "Model retainers, contractor costs, delivery hours, client acquisition and capacity.", "agency-break-even-calculator"],
  ["Mobile auto detailing", "Calculate appointments needed after supplies, travel, labor and marketing costs.", "mobile-detailing-break-even-calculator"],
  ["E-commerce store", "Include COGS, fulfillment, shipping subsidy, returns, payment fees and customer acquisition cost.", "ecommerce-break-even-calculator"],
  ["Restaurant business", "Turn food cost, labor, packaging, delivery commissions and overhead into an order target.", "restaurant-break-even-calculator"],
  ["Salon business", "Estimate appointments required using service price, product usage, stylist labor and utilization.", "salon-break-even-calculator"],
];



export default function HomeSEO() {
  return (
    <section className="seo-content" aria-labelledby="seo-heading">
      <BreakevenReference />
      <div className="seo-intro">
        <span>SMALL BUSINESS BREAK-EVEN ANALYSIS</span>
        <h2 id="seo-heading">A free break-even calculator built for real operating decisions</h2>
        <p>
          MyBreakeven helps small business owners calculate exact break-even revenue,
          required sales volume, qualified inquiries and delivery capacity. It compares
          the target with the productive hours you enter; actual demand needs separate evidence.
          Results retain fractional precision and also show the minimum practical whole
          orders, jobs, clients or appointments needed.
        </p>
      </div>
      <div className="seo-models" aria-label="Available industry break-even models">
        {models.map(([name, description, slug]) => (
          <article key={name}>
            <h3><a href={`/calculators/${slug}/`}>{name} break-even calculator</a></h3>
            <p>{description}</p>
            <span className="seo-model-open" aria-hidden="true">Open calculator <ArrowRight /></span>
          </article>
        ))}
      </div>
      <div className="seo-method">
        <div>
          <span>HOW THE CALCULATION WORKS</span>
          <h2>From contribution margin to a monthly sales target you can check</h2>
        </div>
        <ol>
          <li><strong>Calculate contribution per sale.</strong> Subtract direct materials, labor, other variable costs, acquisition cost and payment fees from average price. <a href="/blogs/fixed-vs-variable-costs/">Distinguish fixed and variable costs</a> before choosing the inputs; restaurant operators can also <a href="/calculators/food-cost-calculator/">reconcile actual food cost from inventory and sales</a>.</li>
          <li><strong>Set the monthly amount to cover.</strong> Use operating fixed costs for a zero-profit operating threshold. Add owner pay only if it is not already in costs, and add optional profit only for a higher funding target.</li>
          <li><strong>Calculate the exact sales target.</strong> Divide the monthly amount to cover by contribution per sale without prematurely rounding the result. <a href="/blogs/break-even-formula-units-dollars/">Compare the units and revenue formulas</a> or <a href="/blogs/calculate-break-even-point/">follow the step-by-step calculation</a>.</li>
          <li><strong>Check capacity and inquiry requirements.</strong> Compare required sales with team capacity and translate the sales target into required customer inquiries.</li>
        </ol>
      </div>
      <div className="seo-example" aria-labelledby="seo-example-heading">
        <div>
          <span>WORKED SERVICE BUSINESS EXAMPLE</span>
          <h2 id="seo-example-heading">How many customers do you need to break even?</h2>
          <p>
            These are illustrative inputs, not market averages. Suppose a service sells for $200.
            Materials, labor, travel and acquisition cost $95 per job, and a 2.5% payment fee costs $5.
            Each completed job therefore contributes $100 toward monthly costs.
          </p>
          <p>
            With $2,400 in overhead and $1,600 in owner pay, the business needs 40 jobs
            ($8,000 in sales) to cover costs and owner pay. Add a $1,000 profit goal and the
            target becomes 50 jobs ($10,000 in sales). At a 25% inquiry-to-job conversion
            rate, those 50 jobs require 200 inquiries.
          </p>
          <p>
            Now check delivery: two people working 20 hours a week at 50% productive
            utilization provide about 87 delivery hours a month. If each job takes two
            hours, they can complete only 43 whole jobs. The 50-job profit target needs
            more capacity or a change in price, costs or the profit goal.
          </p>
          <p className="seo-example-source">
            The basic break-even formula is fixed costs divided by contribution per sale;
            this example separately includes owner pay, a profit target, inquiries and
            delivery capacity. <a href="https://legacy.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point">See the U.S. Small Business Administration&apos;s break-even method</a>.
            {" "}<a href="#calculator">Run your own numbers in the free calculator</a>. For receipts and bills that fall on different dates, <a href="/calculators/cash-flow-forecast-template/">build a separate 13-week cash flow forecast</a>; break-even profit is not the same as available cash.
          </p>
        </div>
        <dl aria-label="Illustrative break-even results">
          <div><dt>Contribution per job</dt><dd>$100</dd></div>
          <div><dt>Jobs covering overhead and owner pay</dt><dd>40</dd></div>
          <div><dt>Jobs for $1,000 profit</dt><dd>50</dd></div>
          <div><dt>Inquiries at 25% conversion</dt><dd>200</dd></div>
          <div><dt>Whole jobs the team can deliver</dt><dd>43</dd></div>
        </dl>
      </div>
      <div className="seo-section"><h2>Free business planning tools</h2><p>Check pricing, ad returns, billable hours and cash before building your full business plan.</p><CalculatorGroups /><a className="home-tools-all" href="/tools/">Explore business calculators <ArrowRight aria-hidden="true" /></a></div>
      <div className="faq" aria-labelledby="faq-heading">
        <span>FREQUENTLY ASKED QUESTIONS</span>
        <h2 id="faq-heading">Small business break-even calculator FAQs</h2>
        <div>
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
