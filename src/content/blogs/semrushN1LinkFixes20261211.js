// Semrush Batch N1 (2026-12-11): one contextual link from each closely related older guide
// to the new price page or calculator, so every new page is reachable from its cluster.
const link = (anchor, html) => [anchor, `<p class="guide-tool-link"><strong>Related:</strong> ${html}</p>` + anchor];
export const semrushN1LinkFixes = {
  'commercial-cleaning-contract-bid': [link('<h2>FAQs</h2>', 'See what businesses usually pay in <a href="/blogs/commercial-cleaning-prices/">commercial cleaning prices per square foot and per hour</a>, or quote a building in the <a href="/calculators/cleaning-quote-calculator/">cleaning quote calculator</a>.')],
  'how-much-to-charge-for-house-cleaning': [link('<h2>FAQs</h2>', 'Turn square feet into a price per visit with the <a href="/calculators/cleaning-quote-calculator/">cleaning quote calculator</a>, or price rooms and stairs with the <a href="/calculators/carpet-cleaning-price-calculator/">carpet cleaning price calculator</a>.')],
  'is-a-cleaning-business-profitable': [link('<h2 id="faqs">FAQs</h2>', 'Check the profit on a single carpet job with the <a href="/calculators/carpet-cleaning-price-calculator/">carpet cleaning price calculator</a>.')],
  'photography-pricing-packages': [link('<h2>FAQs</h2>', 'Compare your wedding package with what couples pay in <a href="/blogs/wedding-photography-pricing/">wedding photography cost</a>.')],
  'corporate-headshot-pricing': [link('<h2 id="faqs">FAQs</h2>', 'Covering a whole conference or party instead? See <a href="/blogs/event-photography-pricing/">event photography pricing and hourly rates</a>.')],
  'catering-quote-profit': [link('<h2 id="faqs">FAQs</h2>', 'Pricing a food truck booking? See <a href="/blogs/food-truck-catering-pricing/">how much it costs to hire a food truck</a>, including per-guest prices and minimums.')],
};
