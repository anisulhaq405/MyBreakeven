import {guideTopic} from './novemberTopics.js';

// December 10, 2026 on-page review: 125 guides carried the old catch-all tag "Break-Even
// Concepts" in their breadcrumb even when the guide is about payroll, loans or bookkeeping.
// Show the guide's own topic (from novemberTopics.js) instead. The stored tag is unchanged.
export const guideTagLabel = article => article?.tag === 'Break-Even Concepts' ? guideTopic(article.slug)?.title || article.tag : article?.tag;
