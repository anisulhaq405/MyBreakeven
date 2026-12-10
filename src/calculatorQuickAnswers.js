// December 10, 2026 on-page review: calculators with Search Console impressions had no
// short answer near the top. Each box gives the formula and one worked number taken from
// the calculator's own example, so a reader (or an AI answer) gets the result in one glance.
// Fee rates match the figures already on each page (eBay and PayPal checked December 9, 2026).
export const calculatorQuickAnswers = {
  'ebay-fee-calculator': {
    question: 'How much does eBay take from a sale?',
    html: '<p><strong>For most US categories, eBay takes 13.6% of the total sale amount (item price, shipping and sales tax) plus $0.40 per order.</strong> The per-order charge is $0.30 when the order total is $10 or less, and the part of an item price above $7,500 is charged 2.35%.</p><p><strong>Example:</strong> on a $100 sale, the fee is $13.60 + $0.40 = <strong>$14.00</strong>, so you receive $86.00 before your own costs. Rates differ by category, so check yours on <a href="https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822">eBay\'s selling fees page</a>.</p>',
  },
  'paypal-fee-calculator': {
    question: 'How much does PayPal charge?',
    html: '<p><strong>PayPal fee = payment × percentage + fixed fee.</strong> US rates for domestic business payments, checked December 9, 2026:</p><ul><li><strong>PayPal Checkout</strong> (website or online store): 3.49% + $0.49</li><li><strong>Goods and Services</strong> (buyer pays you in the PayPal app): 2.99%</li><li><strong>QR code</strong> (in person): 2.29% + $0.09</li></ul><p><strong>Example:</strong> a $100 Checkout payment costs $3.49 + $0.49 = <strong>$3.98</strong>, so you receive $96.02. Source: <a href="https://www.paypal.com/us/business/paypal-business-fees">PayPal business fees</a>.</p>',
  },
  'net-cash-flow-calculator': {
    question: 'What is the net cash flow formula?',
    html: '<p><strong>Net cash flow = cash received − cash paid</strong> in the same period. Count only money that actually came into or left your bank account, not invoices sent or bills received.</p><p><strong>Example:</strong> $24,000 received − $21,500 paid = <strong>$2,500</strong> net cash flow. With $5,000 in the bank at the start, the closing balance is $5,000 + $2,500 = $7,500.</p>',
  },
  'business-loan-calculator': {
    question: 'How is a business loan payment calculated?',
    html: '<p><strong>Monthly payment = P × r ÷ [1 − (1 + r)<sup>−n</sup>]</strong>, where P is the amount borrowed, r is the yearly interest rate ÷ 12 and n is the number of months.</p><p><strong>Example:</strong> $50,000 at 9% for 36 months is about <strong>$1,589.99 a month</strong>, or about $57,240 repaid in total. If the lender keeps a $500 fee, you receive only $49,500, so compare offers by total cost, not just the rate.</p>',
  },
  'commercial-real-estate-loan-calculator': {
    question: 'How is a commercial real estate loan payment calculated?',
    html: '<p><strong>The monthly payment uses the same loan formula as any amortizing loan, spread over the amortization period</strong> (often longer than the loan term). When the term ends first, the unpaid balance is due as a balloon payment.</p><p><strong>Example:</strong> a $625,000 property with $125,000 down needs a $500,000 loan (80% loan-to-value). At 6% over 25 years the payment is <strong>$3,221.51 a month</strong>. After 5 years, a balloon of $449,660.43 is still owed. With $60,000 of yearly net operating income, the debt service coverage ratio (DSCR) is about 1.55.</p>',
  },
  'business-line-of-credit-calculator': {
    question: 'How is line of credit interest calculated?',
    html: '<p><strong>Interest = balance × yearly rate ÷ 365 × days at that balance.</strong> You pay interest only on the money you have drawn, for the days it stays drawn.</p><p><strong>Example:</strong> at 12%, a balance of $10,000 for 10 days, $15,000 for 10 days and $11,000 for 11 days gives about <strong>$121.97</strong> of interest for January. A $25 fee brings the month\'s cost to $146.97.</p>',
  },
  'business-depreciation-calculator': {
    question: 'How do you calculate depreciation?',
    html: '<p><strong>Straight-line depreciation = (cost − salvage value) ÷ useful life.</strong> Double-declining balance = book value at the start of the year × (2 ÷ useful life).</p><p><strong>Example:</strong> a $12,000 asset with a $2,000 salvage value and a 5-year life gives <strong>$2,000 a year</strong> with straight-line. Double-declining gives $4,800 in year one (40% of $12,000) and $2,880 in year two. Both stop at the $2,000 salvage value. For tax returns, follow the IRS rules in <a href="https://www.irs.gov/publications/p946">Publication 946</a>.</p>',
  },
  'prorated-rent-calculator': {
    question: 'How do you calculate prorated rent?',
    html: '<p><strong>Prorated rent = monthly rent ÷ days in the month × days charged.</strong> Count both the first and the last charged day.</p><p><strong>Example:</strong> $1,800 rent, charged from November 16 to 30 (15 of 30 days): $1,800 ÷ 30 × 15 = <strong>$900</strong>. Some leases use a yearly 365-day rate instead: $1,800 × 12 ÷ 365 × 15 = $887.67. Check which method your lease uses.</p>',
  },
};
