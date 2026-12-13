// Semrush Batch N3 (2026-12-13): Related links from closely related older guides to the six new
// template resources, so every new page is reachable from its cluster.
const link = (anchor, html) => [anchor, `<p class="guide-tool-link"><strong>Related:</strong> ${html}</p>` + anchor];
export const semrushN3LinkFixes = {
  'landscaping-job-costing-estimate-vs-actual': [link('<h2 id="faqs">FAQs</h2>', 'Need to send a price before the job? Use the free <a href="/resources/job-estimate-template/">job estimate template (Excel and Word)</a>.')],
  'cleaning-estimate-vs-actual-job-cost': [link('<h2 id="common-mistakes">Common mistakes</h2>', 'Write the customer-facing price with the free <a href="/resources/job-estimate-template/">job estimate template</a>.')],
  'post-construction-cleaning-estimate': [link('<h2 id="faqs">FAQs</h2>', 'Turn your walkthrough into a written price with the <a href="/resources/job-estimate-template/">job estimate template (Excel and Word)</a>.')],
  'how-to-start-a-cleaning-business': [link('<h2 id="mistakes">Common mistakes when starting</h2>', 'Put your launch plan on paper with the free <a href="/resources/cleaning-business-plan-template/">cleaning business plan template (Word and Excel)</a>.')],
  'is-a-cleaning-business-profitable': [link('<h2 id="faqs">FAQs</h2>', 'Plan your prices, break-even cleans and startup costs in the <a href="/resources/cleaning-business-plan-template/">cleaning business plan template</a>.')],
  'how-much-does-it-cost-to-open-a-salon': [link('<h2>Common mistakes</h2>', 'Write the full plan with the free <a href="/resources/salon-business-plan-template/">salon business plan template (Word and Excel)</a>.')],
  'salon-break-even': [link('<h2 id="faqs">FAQs</h2>', 'Use these numbers in a full plan: <a href="/resources/salon-business-plan-template/">salon business plan template</a>.')],
  'how-to-analyze-financial-statements': [link('<h2 id="sources">Sources and accounting boundary</h2>', 'Build your own profit and loss, balance sheet and cash summary in one file with the free <a href="/resources/financial-statement-template/">financial statement template (Excel)</a>.')],
  'mobile-detailing-business-startup-cost': [link('<h2>Frequently asked questions</h2>', 'Write your launch plan with the free <a href="/resources/mobile-detailing-business-plan-template/">mobile detailing business plan template (Word and Excel)</a>.')],
  'is-mobile-detailing-profitable': [link('<h2>FAQs</h2>', 'Plan break-even jobs and startup costs in the <a href="/resources/mobile-detailing-business-plan-template/">mobile detailing business plan template</a>.')],
  'restaurant-prime-cost': [link('<h2>FAQs</h2>', 'Track prime cost every month in the free <a href="/resources/restaurant-profit-and-loss-template/">restaurant profit and loss template (Excel)</a>.')],
  'restaurant-food-cost-percentage': [link('<h2>FAQs</h2>', 'See food cost next to labor and other costs in the <a href="/resources/restaurant-profit-and-loss-template/">restaurant P&amp;L template</a>.')],
};
