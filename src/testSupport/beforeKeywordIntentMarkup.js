// Keep historical release checks scoped to their original markup.
// December 9, 2026: also remove the quick-answer section and review date added to the
// restaurant, salon and photography calculators, so older hash checks still apply.
export function beforeKeywordIntentMarkup(html) {
  // December 10, 2026: related calculator links moved from above the hero to the
  // "Check the next business decision" section; put them back for the old hashes.
  let movedLinks = '';
  return html
    .replace(/<section class="industry-copy" id="(?:residential-commercial-break-even|salon-capacity-check)">[\s\S]*?<\/section>/g, '')
    .replace(/<section class="industry-quick-answer" id="quick-answer" aria-labelledby="industry-quick-answer-title">[\s\S]*?<\/section>/g, '')
    .replace(/<div class="industry-related-tools">([\s\S]*?)<\/div>/, (_, links) => { movedLinks = links; return ''; })
    .replace('<section class="industry-hero">', () => movedLinks + '<section class="industry-hero">')
    .replace('Method and example inputs reviewed December 9, 2026', 'Method and example inputs reviewed October 13, 2026');
}
