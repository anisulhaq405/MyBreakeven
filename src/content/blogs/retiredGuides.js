// Guides merged into another guide: old slug -> new slug. Each one also needs a 301 in
// public/.htaccess. Kept separate so calculators can import it without the guide text.
export const retiredGuides = Object.freeze({
  'equivalent-ratio-tables-word-problems': 'find-missing-value-equivalent-ratios',
});
export const isPublishedGuide = post => !Object.hasOwn(retiredGuides, post.slug);

// The equivalent ratio calculator linked to both guides. Its practice link now opens the merged section.
export const mergedRatioToolLinks = related => related.map(([label, url]) =>
  [label, url === '/blogs/equivalent-ratio-tables-word-problems/' ? '/blogs/find-missing-value-equivalent-ratios/#ratio-word-problems' : url]);
