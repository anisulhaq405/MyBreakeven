// Widgets used by one guide only. They load with that guide, so other guides do not download them.
const loaders = {
  'operating-cash-flow': () => import('./OperatingCashFlowWidget.jsx'),
  'whatnot-seller-fees': () => import('./WhatnotFeeWidget.jsx'),
  'profitability-index': () => import('./ProfitabilityIndexWidget.jsx'),
  'cash-flow-to-stockholders-and-creditors': () => import('./CashIdentityWidget.jsx'),
  'annual-net-cash-inflow': () => import('./CashInflowWidget.jsx'),
};
const loaded = new Map();

export async function loadArticleWidget(slug) {
  if (loaders[slug] && !loaded.has(slug)) loaded.set(slug, (await loaders[slug]()).default);
}

// The static build renders every guide, so it loads all widgets first.
export const loadAllArticleWidgets = () => Promise.all(Object.keys(loaders).map(loadArticleWidget));

export const getArticleWidget = slug => loaded.get(slug);
