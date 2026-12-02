const published = '2026-12-02';

function guide({slug, title, seoTitle, description, keyword, tag, image, alt, answer, sections, faq}) {
  return {
    id: slug, slug, title, seoTitle, description, metaDescription: description,
    primaryKeyword: keyword, opening: answer, tag,
    tags: [keyword, 'Worked example'], published, modified: published,
    editorialStatus: 'published', imageCaption: 'AI-generated editorial illustration.', image: '/images/blog/' + image, alt,
    answerHtml: '<h2>Quick answer</h2><p>' + answer + '</p>',
    sectionLinks: sections.map(([id, heading]) => [id, heading]),
    html: sections.map(([id, heading, body]) => `<h2 id="${id}">${heading}</h2>${body}`).join(''),
    faq: faq.map(([q, a]) => ({q, a})),
  };
}

export const sellerAndWarehouseGuides = [
  guide({
    slug: 'warehouse-automation-roi',
    title: 'Warehouse Automation ROI: Compare Conveyor, Sortation and AMRs',
    seoTitle: 'Warehouse Automation ROI and Payback',
    description: 'Compare conveyor, sortation and autonomous mobile robots using the same warehouse workload, with a worked payback schedule and rollout-delay test.',
    keyword: 'warehouse automation ROI',
    tag: 'Break-Even Concepts',
    image: 'warehouse-automation-roi-feature.webp',
    alt: 'Warehouse conveyor, sortation equipment and mobile robots carrying totes',
    answer: 'Warehouse automation pays back in the first month when cumulative cash savings cover installation, rollout and running costs. For the same fictional warehouse, autonomous mobile robots (AMRs) pay back in 29 months, conveyor in 33 and sortation in 41. A slower AMR rollout with lower labor savings moves its payback to month 46.',
    sections: [
      ['baseline', 'Set one warehouse baseline before collecting quotes', `<p>Use one facility handling 10,000 orders per month and compare projects against the same staffing schedule, order mix and service target. Map travel, induction, exception handling, picking and packing. Conveyor addresses a fixed transport path, sortation routes items or cartons, and AMRs can handle transport between selected stations. These options affect different tasks. Ask each vendor to show which hours disappear and which move elsewhere.</p><p>Count a staffing benefit only when the business can remove overtime or agency labor, avoid a planned hire, or redeploy workers to measured additional output. Do not count the same hours as both payroll savings and new revenue. Keep the baseline order volume constant unless demand supports a separate throughput case.</p>`],
      ['comparison', 'Compare the three projects on the same cash basis', `<p>The following fictional figures are in USD. Setup is paid at month zero and includes equipment, integration, commissioning and training. For simplicity, months 1–3 have no net benefit. Steady benefits and costs start in month 4 and are recorded at each month-end. There is no resale value in this example.</p><p><strong>Monthly net cash benefit = cash savings − monthly running costs.</strong> Start the cumulative balance at minus the setup cost. Add each month’s net cash benefit and note the first month-end at zero or above.</p><ul><li><strong>Conveyor:</strong> $180,000 setup; $8,000 monthly labor benefit less $2,000 running costs = $6,000 net per month. Recovery takes 30 earning months and occurs at the end of month 33.</li><li><strong>Sortation:</strong> $300,000 setup; $11,000 monthly benefit less $3,000 running costs = $8,000 net per month. Recovery takes 37.5 earning months on an even-flow basis and occurs at the end of month 41 under the stated month-end convention.</li><li><strong>AMRs:</strong> $130,000 setup; $7,500 monthly benefit less $2,500 running costs = $5,000 net per month. Recovery takes 26 earning months and occurs at the end of month 29.</li></ul><p>Payback answers when the project recovers cash. For simple 36-month ROI, compare 33 months of gross benefits against setup plus 33 months of running costs. AMRs: ($247,500 − $212,500) ÷ $212,500 = 16.5%. Conveyor: ($264,000 − $246,000) ÷ $246,000 = 7.3%. Sortation: ($363,000 − $399,000) ÷ $399,000 = −9.0%. These are undiscounted results under evenly scheduled monthly inputs.</p>`],
      ['delay', 'Stress-test rollout and actual labor savings', `<p>Suppose AMRs require six months of rollout instead of three and add $10,000 of documented downtime cost at month 6. With the same steady $5,000 net benefit, there are 28 earning months after rollout, and recovery moves to month 34. If only $6,000 of monthly labor savings is realizable against $2,500 of running costs, $140,000 ÷ $3,500 requires 40 earning months. Recovery then moves to month 46.</p><p>Before choosing a project, ask for a floor layout, peak throughput test, exception workflow, support contract and a staffing plan that reflects the new process. Include software renewals, spare parts and extra manual handling in their expected months. Enter the dated costs and benefits in the <a href="/calculators/business-roi-calculator/">Business ROI Calculator</a> and use the <a href="/blogs/payback-period/">payback guide</a> for recovery timing. The <a href="/blogs/capital-budgeting/">capital budgeting guide</a> explains what to compare once the projects have different useful lives.</p><p>For a warehouse-specific input checklist, see <a href="https://warehouseupgrade.com/tools/warehouse-automation-roi-calculator">Warehouse Upgrade’s automation calculator</a>. The numbers above are teaching assumptions, and actual project bids and throughput tests determine the inputs.</p>`],
    ],
    faq: [
      ['Can I treat every saved labor hour as cash savings?', 'Count hours as cash savings only when staffing spend actually falls or an otherwise necessary cost is avoided. Model other redeployment benefits separately.'],
      ['Why does sortation recover at month 41?', 'It needs 37.5 months of steady benefits. With three rollout months and cash posted at each month-end, month 41 is the first nonnegative cumulative month.'],
      ['Does the fastest payback win?', 'Compare reliability, throughput, remaining benefits after recovery and discounted cash flows across a consistent horizon.'],
      ['How do I model maintenance and rollout costs?', 'Put each incremental payment in its expected period and check recovery against cumulative net cash flow.'],
    ],
  }),
  guide({
    slug: 'ebay-store-subscription-break-even',
    title: 'Is an eBay Store Worth It? Subscription Break-Even by Listings and Sales',
    seoTitle: 'eBay Store Subscription Break-Even',
    description: 'Compare eBay No Store and Basic Store costs by monthly listings, completed sales and category fee savings, with a worked subscription break-even example.',
    keyword: 'ebay store fees',
    tag: 'E-commerce',
    image: 'ebay-store-subscription-feature.webp',
    alt: 'Online reseller’s desk with parcel boxes, a listing screen and a monthly tally',
    answer: 'An eBay Store subscription breaks even when monthly listing and selling fee savings cover the subscription price. In this fictional No Store vs Basic comparison, $17.50 in listing savings leaves $4.50 of a $22 subscription to recover. At $0.30 saved per sale, the seller needs 15 completed orders that month.',
    sections: [
      ['inputs', 'Pull two matched scenarios from your own month', `<p>Start with one US eBay category and one billing month. Count fee-eligible new and renewed listings separately from sold orders. Use the plan’s allowance for your listing format and category. Compare final-value fees on the same orders using eBay’s applicable total-of-sale fee base. Item price, eligible shipping, tax and other amounts can affect that base. Include contract term and any tax on the subscription in the budget you actually pay.</p><p>Use <a href="https://www.ebay.com/help/selling/fees-credits-invoices/shop-selling-fees?id=4809">eBay’s Store selling fees</a> and <a href="https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822">standard selling fees</a> to verify both schedules, and check the <a href="https://www.ebay.com/sellercenter/selling/start-selling-on-ebay/seller-fees">seller fee overview</a> for listing allowances. Optional listing upgrades, promotions and extras should only enter the comparison if they change between scenarios.</p>`],
      ['example', 'Worked monthly comparison: No Store versus Basic', `<p>For this example only, assume a $22 subscription, 250 free eligible listings without a Store, at least 300 with Basic, a $0.35 insertion fee above the No Store allowance, and $0.30 less in final-value fees per completed order under Basic. These are illustrative inputs to demonstrate the calculation. Replace them with your account’s actual plan and category rates.</p><ol><li>At 300 listings, 50 No Store listings incur $0.35 each, or <strong>$17.50</strong>. Assume Basic covers all 300.</li><li>Subtract the $17.50 saving from the $22 subscription. You need <strong>$4.50</strong> in further monthly savings.</li><li>Divide $4.50 by $0.30 saved per order. <strong>15 completed orders</strong> exactly cover the remaining subscription cost. At 40 orders, total savings are $17.50 + $12.00 = $29.50, leaving a <strong>$7.50 monthly advantage</strong>.</li></ol><p><strong>Monthly gain from Basic = listing-fee savings + selling-fee savings − subscription cost.</strong> If listings already cover the subscription, the required sales count is zero under those assumptions. If a gap remains and there is no saving per sale, extra sales do not close it.</p><p>Low-volume check: at 100 listings and 20 sales, there is no listing saving and the final-value-fee saving is $6.00. The $22 subscription costs <strong>$16 more</strong> under those assumptions.</p>`],
      ['decision', 'Use the order calculator after choosing the monthly plan', `<p>For multiple categories, sum each order group’s actual fee savings. An average saving is only useful if your future mix is similar. If the subscription has a commitment, test a quiet month and the full term. A positive holiday-month result alone may not cover slower months.</p><p>Use the <a href="/calculators/ebay-fee-calculator/">eBay Fee Calculator</a> to estimate a supported individual order’s contribution. Verify Store-specific schedules separately. After choosing the plan, include the subscription once in monthly overhead when using the <a href="/blogs/ecommerce-profit-margin/">ecommerce profit margin guide</a>. For dispatch planning, use <a href="/blogs/ecommerce-orders-per-day-profitable/">the ecommerce orders-per-day guide</a>.</p>`],
    ],
    faq: [
      ['Are listings and completed orders interchangeable?', 'Listings use listing allowances. Completed orders drive the sale-related fee comparison. Track both.'],
      ['What if I never exceed my free listing allowance?', 'Use zero listing savings and compare sale-fee savings and any separately valued benefits with the subscription cost.'],
      ['Does the example apply to every category?', 'No. Use both current category schedules and account-specific terms before deciding.'],
      ['When does the plan exactly break even?', 'Break-even is the point where listing plus sale-fee savings equal the subscription cost for the comparison period.'],
    ],
  }),
  guide({
    slug: 'printify-etsy-profit-per-sale',
    title: 'Printify + Etsy Profit per Sale: T-Shirt Costs and Payout Example',
    seoTitle: 'Printify + Etsy Profit per Sale Example',
    description: 'Reconcile a Printify T-shirt charge with Etsy fees and payout. Calculate per-order contribution and estimate the cash needed before marketplace funds arrive.',
    keyword: 'how much does Printify take per sale',
    tag: 'E-commerce',
    image: 'printify-etsy-profit-feature.webp',
    alt: 'Printed T-shirt with a mailer and two order receipts on a seller’s worktable',
    answer: 'Printify charges you for the product and shipping on an integrated Etsy order. Etsy collects the buyer’s payment and deducts its own fees. In this fictional $29 T-shirt sale, Etsy fees are $3.21 and Printify charges $16, leaving $9.79 in contribution before overhead and other costs.',
    sections: [
      ['two-transactions', 'Follow the two transactions for one Etsy order', `<p>Find the buyer payment and fees in your Etsy payment account. Then find the matching Printify order and check its selected provider, print size, variant and delivery destination. Printify explains that your sales channel controls its own payout schedule while production and shipping are charged to your Printify balance or linked payment method. Check <a href="https://help.printify.com/hc/en-us/articles/4483601124113-How-does-the-payment-process-work">Printify’s payment example</a> and use your order receipt for the actual charge.</p>`],
      ['worked-order', 'Worked US example: a $29 T-shirt order', `<p>Assume $25 item price plus $4 buyer-paid shipping, one $0.20 listing fee allocated to this order, no sales tax in the modeled fee base, and no ads or discounts. Use 6.5% transaction fees and US Etsy Payments processing at 3% + $0.25 for this example. Check <a href="https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy">Etsy seller fees</a> and <a href="https://help.etsy.com/hc/en-us/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy">Etsy payment processing fees</a> for your market. Actual processing bases and fee lines can differ, including where tax applies.</p><ul><li>Customer payment: <strong>$29.00</strong>.</li><li>Etsy fees: $1.89 transaction + $1.12 processing + $0.20 listing = <strong>$3.21</strong>, rounding each line to cents.</li><li>Modeled Etsy proceeds: $29.00 − $3.21 = <strong>$25.79</strong>, before reserves, adjustments or bundled deposits.</li><li>Separate Printify charge: $11.50 production + $4.50 shipping = <strong>$16.00</strong>. These are fictional supplier quotes.</li><li>Contribution: $25.79 − $16.00 = <strong>$9.79</strong> before subscriptions, ads, refunds, overhead and tax.</li></ul><p><strong>Contribution per order = buyer payment − marketplace fees − supplier charge − any other costs that vary with that order.</strong> Use the same order ID and currency when reconciling the two records.</p><p>The customer’s $4 shipping payment is revenue included in the $29 order. The $4.50 supplier shipping charge is a cost in the separate $16 fulfillment total. Enter each once.</p>`],
      ['payout-gap', 'Estimate the cash needed before Etsy pays out', `<p>If ten identical Printify orders enter production before an Etsy payout lands, the seller needs <strong>$160</strong> for production and shipping (10 × $16). When all ten orders settle under the example assumptions, they contribute $97.90 before other costs. The $160 is an upfront cash requirement, and the $97.90 is the contribution after the orders settle. Use actual production-approval dates, card or balance draws and Etsy deposit dates to forecast that gap.</p><p>Use the <a href="/calculators/etsy-fee-calculator/">Etsy Fee Calculator</a> for the Etsy fee side. If you enter supplier production and shipping in the tool’s cost fields, read the final contribution directly and avoid subtracting them again. For wider store planning, use the <a href="/blogs/ecommerce-profit-margin/">ecommerce profit margin guide</a> and check repeat fulfillment costs in the <a href="/blogs/ecommerce-shipping-costs/">shipping cost guide</a>.</p>`],
    ],
    faq: [
      ['Does Printify take a fixed percentage of an Etsy sale?', 'In the integrated order modeled here, Printify bills production and shipping separately. Use your chosen provider and variant’s order quote.'],
      ['Is the Etsy payout the profit on the order?', 'Subtract the matching Printify charge and other order-level costs from marketplace proceeds to find contribution. Deduct overhead separately to estimate operating profit.'],
      ['Why can I need cash on an order that earns a profit?', 'Printify can charge production and shipping before the marketplace deposit becomes available.'],
      ['Should I count shipping twice?', 'Keep the shipping amount charged to the buyer in revenue and the supplier shipping charge in fulfillment costs. Enter each once.'],
    ],
  }),
];
