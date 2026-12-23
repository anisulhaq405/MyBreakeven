import {topicFeatureImages} from '../topicFeatureImages.js';
// Keep historical release checks scoped to their original markup.
// December 9, 2026: also remove the quick-answer section and review date added to the
// restaurant, salon and photography calculators, so older hash checks still apply.
export function beforeKeywordIntentMarkup(html) {
  // December 10, 2026: related calculator links moved from above the hero to the
  // "Check the next business decision" section; put them back for the old hashes.
  let movedLinks = '';
  // December 23, 2026: the featured image and quick answer share one wrapper, with the section nav after it.
  return html
    .replace(/<div class="calc-pair industry-pair">(<figure class="industry-tool-feature">[\s\S]*?<\/figure>)([\s\S]*?)<\/div>(<nav class="tool-guide-nav industry-page-nav")/, '$1$2$3')
    // The break-even chart moved from below the two panels into the shorter column.
    .replace(/<div class="calc-aside calc-aside-(?:left|right)">(<figure class="ec-chart">[\s\S]*?<\/figure>)<\/div><\/div>/, '</div>$1')
    .replace(/<section class="industry-copy" id="(?:residential-commercial-break-even|salon-capacity-check)">[\s\S]*?<\/section>/g, '')
    .replace(/<section class="industry-quick-answer" id="quick-answer" aria-labelledby="industry-quick-answer-title">[\s\S]*?<\/section>/g, '')
    .replace(/<div class="industry-related-tools">([\s\S]*?)<\/div>/, (_, links) => { movedLinks = links; return ''; })
    .replace('<section class="industry-hero">', () => movedLinks + '<section class="industry-hero">')
    .replace('Method and example inputs reviewed December 9, 2026', 'Method and example inputs reviewed October 13, 2026')
    .replace(/<figure class="industry-tool-feature">[\s\S]*?<\/figure>/, beforeTopicFeatureImage)
    .replace(/imageSrcSet="[^"]*"/, set => Object.keys(industryCovers).reduce((out, slug) => out.replaceAll(topicFeatureImages[`calculators/${slug}`].image.replace('.webp', ''), `/images/title-covers/tool-${slug}-20261026`), set));
}

// December 15, 2026: industry calculators in the topic-image batch show a topic-specific
// featured image. Put back the earlier title cover and alt text for the old hashes.
const industryCovers = {
  'landscaping-break-even-calculator': 'Landscaping',
  'photography-business-break-even-calculator': 'Photography',
  'salon-break-even-calculator': 'Salon',
  // December 22, 2026 (batch 2).
  'agency-break-even-calculator': 'Agencies',
  'cleaning-business-break-even-calculator': 'Cleaning',
  'ecommerce-break-even-calculator': 'E-commerce',
  'mobile-detailing-break-even-calculator': 'Mobile Detailing',
  'restaurant-break-even-calculator': 'Restaurant',
};
function beforeTopicFeatureImage(figure) {
  for (const [slug, short] of Object.entries(industryCovers)) {
    const topic = topicFeatureImages[`calculators/${slug}`];
    if (!topic || !figure.includes(topic.image)) continue;
    const oldBase = `/images/title-covers/tool-${slug}-20261026`, newBase = topic.image.replace('.webp', '');
    return figure.replaceAll(newBase, oldBase).replace(`alt="${topic.alt}"`, `alt="${short} break-even planning: direct costs, contribution, monthly sales target and working capacity."`);
  }
  return figure;
}
