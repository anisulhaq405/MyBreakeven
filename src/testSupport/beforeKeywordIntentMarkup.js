// Keep historical release checks scoped to their original markup.
export function beforeKeywordIntentMarkup(html) {
  return html.replace(/<section class="industry-copy" id="(?:residential-commercial-break-even|salon-capacity-check)">[\s\S]*?<\/section>/g, '');
}
