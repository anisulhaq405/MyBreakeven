import {batchThreeResourceMeta} from './batchThreeResourceMeta.js';
export {newPlanningDate} from './batchThreeResourceMeta.js';

const templates = {
  'resources/swot-analysis-template': {
    file:'swot-analysis-template',
    answer:'A SWOT analysis records internal strengths and weaknesses and external opportunities and threats. Use dated evidence to rank the issues and assign an action for each priority.',
    example:'A bicycle workshop measures a 24-hour turnaround as an internal strength. An employer opening a new bike parking facility nearby is an external opportunity. If that opportunity scores 4 for impact and 3 for evidence confidence, its priority score is 12 out of 25. Assign the owner to test an employer offer by the next review date and track paid bookings.',
    steps:['Record the specific decision, time period and owner before filling the four categories.','Add a dated observation, quote or metric for each entry. Use separate rows for assumptions that still need research.','Rate impact and confidence from 1 to 5. Review the highest scores and assign an action, owner, deadline and success measure.'],
    limits:'The score is a discussion tool. A low-confidence issue with severe downside still deserves an investigation. Compare options using their costs and evidence before committing.',
    faq:[['What goes in the four SWOT categories?','Strengths and weaknesses are internal. Opportunities and threats come from the external market.'],['How do I turn SWOT into action?','Choose the issues that affect the decision, pair each with an action and an owner, then set a deadline and a measure of success.']],
    links:[['Turn priorities into a strategic plan','/blogs/small-business-strategic-planning/'],['Record competitor evidence','/resources/competitive-analysis-template/'],['Collect customer evidence','/blogs/market-research-for-small-business/']],
  },
  'resources/retail-business-plan-template': {
    file:'retail-business-plan-template',
    answer:'A retail business plan connects store traffic and conversion to average basket size, gross margin, inventory commitments and fixed overhead. Use a cash check for inventory paid before sales are collected.',
    example:'A fictional store expects 2,000 visits per month at 25% conversion and a $40 average net basket. That is 500 transactions and $20,000 sales. At $22 merchandise cost and $2 other variable cost per basket, contribution is $16 per transaction. Fixed costs of $6,400 require 400 transactions to break even. The example leaves $1,600 operating profit before tax, while $3,000 opening cash plus $4,000 collected less $9,000 in dated payments produces a $2,000 cash gap.',
    steps:['Fill the Plan tab with store concept, customer, location, vendor terms and expiry or shrink risks.','Enter monthly traffic, conversion, retained basket revenue and cost per basket. Include rent and fixed staffing in overhead.','Reconcile inventory purchases and customer collections in the cash check. Compare planned transactions with the checkout and staffing capacity.'],
    limits:'The operating model uses planning assumptions for the same month. Inventory purchases appear on their payment dates in cash planning. Cost of goods sold reflects items sold and related adjustments.',
    faq:[['What should a retail business plan include?','Cover the customer, location, assortment, suppliers, inventory policies, staffing, sales forecast and funding requirements.'],['How do I find retail break-even transactions?','Divide monthly fixed costs by contribution per basket and round up to the next whole transaction. A nonpositive contribution cannot cover positive fixed costs.']],
    links:[['Expand into the full business plan','/resources/business-plan-template/'],['Check gross margin and cost of goods sold','/blogs/gross-profit-gross-margin/'],['Forecast cash by payment date','/calculators/cash-flow-forecast-template/']],
  },
  'resources/trucking-business-plan-template': {
    file:'trucking-business-plan-template',
    answer:'A trucking business plan starts with lanes, loaded and empty miles, realistic billable rates and direct cost per dispatched mile. Separate the operating model from the cash collected on invoices.',
    example:'A fictional truck runs 10,000 dispatched miles at a 20% empty-mile share, leaving 8,000 billed miles. At $2.50 per billed mile, revenue is $20,000. Diesel at $4 per gallon and 8 mpg costs $0.50 per dispatched mile. Add $0.70 of other variable cost per dispatched mile and $6,000 fixed overhead. Modeled operating profit is $2,000. The minimum whole-cent rate is $2.25 per billed mile for the same mileage and mix.',
    steps:['Describe service area, lanes, equipment, customers, downtime and payment terms in the Plan tab.','Enter all dispatched miles including empty miles. Include fuel price, fuel economy and other variable costs per dispatched mile.','Check the break-even rate and model delays between fuel purchases and invoice collections. Compare the planned miles with actual driver and equipment availability.'],
    limits:'The rate-floor example allocates the cost of empty miles across the billed miles. If there are no billed miles, the floor is unavailable. Treat tolls, maintenance and driver pay consistently across variable and fixed costs.',
    faq:[['How do empty miles affect the rate?','You incur costs across all dispatched miles. Divide total modeled cost by billed miles to calculate the rate those paid miles need to cover.'],['What belongs in the trucking cash plan?','Include expected invoice receipts, fuel, payroll, insurance, lease or loan payments, maintenance and any equipment down payment on their actual dates.']],
    links:[['Check startup equipment and cash needs','/calculators/business-startup-cost-calculator/'],['Build the full business plan','/resources/business-plan-template/'],['Forecast invoice and fuel payment dates','/calculators/cash-flow-forecast-template/']],
  },
};

export const batchThreeResources = Object.fromEntries(Object.entries(templates).map(([route, resource]) => {
  const [,description,title] = batchThreeResourceMeta[route];
  return [route,{...resource,description,title}];
}));
