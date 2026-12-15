// Editorial covers are shared by calculator pages, directory cards and social metadata.
export const calculatorFeatureCovers = {
  'business-roi-calculator': {
    image: '/images/tools/business-roi-investment-review.webp',
    alt: 'Workshop owner reviewing an equipment investment beside the machine',
  },
  'year-over-year-growth-calculator': {
    image: '/images/tools/year-over-year-growth-reports.webp',
    alt: 'Side-by-side annual performance reports on a desk with a laptop',
  },
  'business-depreciation-calculator': {
    image: '/images/tools/business-depreciation-equipment.webp',
    alt: 'Technician inspecting commercial equipment and recording its condition',
  },
};

// December 15, 2026: topic-specific images (see src/topicFeatureImages.js) replace these covers.
// Kept inline so this shared module does not load the full topic-image registry.
const topicCovers = {
  'business-roi-calculator': {"image": "/images/topic-covers/topic-business-roi-calculator-20261215.webp", "alt": "Business ROI example: $2,400 of savings minus $1,800 total costs leaves $600, a 33.33% ROI with a six-month payback"},
  'year-over-year-growth-calculator': {"image": "/images/topic-covers/topic-year-over-year-growth-calculator-20261215.webp", "alt": "Year-over-year bars: Q2 revenue rose from $80,000 to $92,000, a $12,000 change or 15% growth"},
};
for (const [slug, cover] of Object.entries(topicCovers)) Object.assign(calculatorFeatureCovers[slug], cover);
