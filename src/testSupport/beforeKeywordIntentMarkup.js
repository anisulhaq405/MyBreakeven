// Keep historical release checks scoped to their original markup.
// December 9, 2026: also remove the quick-answer section and review date added to the
// restaurant, salon and photography calculators, so older hash checks still apply.
export function beforeKeywordIntentMarkup(html) {
  return html
    .replace(/<section class="industry-copy" id="(?:residential-commercial-break-even|salon-capacity-check)">[\s\S]*?<\/section>/g, '')
    .replace(/<section class="industry-quick-answer" id="quick-answer" aria-labelledby="industry-quick-answer-title">[\s\S]*?<\/section>/g, '')
    .replace('Method and example inputs reviewed December 9, 2026', 'Method and example inputs reviewed October 13, 2026');
}
