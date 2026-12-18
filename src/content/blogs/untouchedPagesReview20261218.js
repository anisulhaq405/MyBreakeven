// December 18, 2026 Search Console review (28 days to December 16): ecommerce-shipping-costs had
// 53 impressions at position 11 and no clicks, and its content had not changed since November 30.
// Searchers asked shopper-side questions ("how much should i expect to pay in total for delivery
// when ordering online?" position 8, "how much do retailers usually charge for shipping?" 11),
// which the page did not answer. Example numbers are fictional and labeled as such.
export const untouchedPagesReviewDate = '2026-12-18';

const shippingAnswer = '<h2 id="what-online-stores-charge-for-shipping">How much do online stores charge for shipping?</h2>'
  + '<p>There is no single price. Most online stores use one of three methods:</p>'
  + '<ul><li><strong>Free shipping over a minimum order</strong>, for example free on orders over $50. The store pays the postage out of its margin, so prices are often a little higher.</li>'
  + '<li><strong>Flat rate</strong>, for example $5.99 on every order, whatever it weighs.</li>'
  + '<li><strong>Live carrier rates</strong>: the checkout shows what the carrier charges for the parcel’s weight, size, distance and speed.</li></ul>'
  + '<h3>What you pay in total when you order online</h3>'
  + '<p><strong>Total at checkout = item prices + shipping + sales tax − discounts.</strong> Example (fictional): a $40 item with $5.99 shipping and 8% sales tax on the item ($3.20) comes to <strong>$49.19</strong>. Some states also charge sales tax on shipping, and faster delivery costs more.</p>'
  + '<h3>For store owners: what you charge is not what shipping costs you</h3>'
  + '<p>If a parcel costs you $10 to send and pack and you charge the buyer $6, you pay the other $4 on every order. The rest of this guide shows how to work that out and decide which method to offer.</p>';

export const untouchedPagesGuideReview = {
  'ecommerce-shipping-costs': {
    seoTitle: 'Ecommerce Shipping Costs: What Stores Charge',
    metaDescription: 'How much online stores charge for shipping: free over a minimum, flat rate or live carrier rates. Formula: carrier cost + packaging + handling − shipping paid.',
    modified: untouchedPagesReviewDate,
  },
};

// This guide keeps its FAQs inline in the article (FAQ schema is read from the same section),
// so the two new questions go at the end of that section.
const lastFaq = '<h3>Will free shipping improve my profit?</h3>';
const shippingFaq = '<h3>How much do online stores usually charge for shipping?</h3><p>It depends on the store. Many offer free shipping above a minimum order, some charge a flat rate such as $5.99, and others show the carrier’s live rate for your parcel at checkout.</p>\n'
  + '<h3>How do I work out the total cost of an online order?</h3><p>Add the item prices and shipping, add sales tax, then take off any discount. A $40 item with $5.99 shipping and $3.20 tax costs $49.19 in total.</p>\n';

export const untouchedPagesGuideLinkFixes = {
  'ecommerce-shipping-costs': [
    ['<h2>What belongs in the shipping calculation?</h2>', shippingAnswer + '<h2>What belongs in the shipping calculation?</h2>'],
    [lastFaq, shippingFaq + lastFaq],
  ],
};
