// Builds dist/llms.txt from the published sitemap so AI search tools can find every public page.
// Titles and summaries come from each prerendered page; guides are grouped by their primary topic.
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { allGuideTopics } from '../src/novemberTopics.js';

const SITE = 'https://mybreakeven.com';
const dist = new URL('../dist/', import.meta.url);

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const clean = s => decode(s).replace(/\s*\|\s*MyBreakeven\s*$/i, '').replace(/[\[\]]/g, '').trim();

async function pageInfo(url) {
  const path = url.replace(SITE, '').replace(/^\//, '');
  const file = new URL(`${path}index.html`, dist);
  if (!existsSync(file)) return null;
  const html = await readFile(file, 'utf8');
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) return null;
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/i)?.[1];
  return { url, path: '/' + path, title: clean(title || path), desc: desc ? decode(desc).trim() : '' };
}

export async function buildLlmsTxt() {
  const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const pages = (await Promise.all(urls.map(pageInfo))).filter(Boolean);
  const bySlug = new Map(pages.filter(p => p.path.startsWith('/blogs/') && p.path !== '/blogs/').map(p => [p.path.split('/')[2], p]));
  const line = p => `- [${p.title}](${p.url})${p.desc ? `: ${p.desc}` : ''}`;
  const section = (heading, list) => list.length ? [`## ${heading}`, ...list.map(line), ''] : [];

  const calculators = pages.filter(p => p.path.startsWith('/calculators/') || p.path === '/tools/');
  const resources = pages.filter(p => p.path.startsWith('/resources/'));
  const hubs = pages.filter(p => p.path.startsWith('/guides/') || p.path === '/blogs/');
  const methodology = pages.filter(p => ['/calculation-methodology/', '/editorial-policy/', '/about-us/', '/calculator-walkthroughs/', '/pro-user-guide/', '/pricing/'].includes(p.path) || p.path.startsWith('/founder/'));

  const used = new Set();
  const topicSections = allGuideTopics.flatMap(topic => {
    const list = topic.slugs.map(s => bySlug.get(s)).filter(p => p && !used.has(p.url));
    list.forEach(p => used.add(p.url));
    return section(`Guides: ${topic.title}`, list);
  });
  const leftovers = [...bySlug.values()].filter(p => !used.has(p.url));

  const out = [
    '# MyBreakeven',
    '',
    '> Free break-even, pricing, cash-flow and small-business finance calculators with worked examples, templates and guides for small and medium businesses. Every calculator shows its formula, and all figures are planning estimates based on the user\'s own assumptions.',
    '',
    `This file lists all ${pages.length} public pages. Pages use plain HTML, so no JavaScript is needed to read them.`,
    '',
    '## Primary page',
    `- [Break-even calculator](${SITE}/): Break-even units and revenue, profit targets, capacity checks, scenarios and a full formula trace.`,
    '',
    ...section('Calculators', calculators),
    ...section('Templates, case studies and resources', resources),
    ...section('Guide hubs', hubs),
    ...topicSections,
    ...section('Other guides', leftovers),
    ...section('About, methodology and editorial policy', methodology),
    '## Calculation policy',
    'A deterministic formula engine calculates all financial values. Exact fractional results are kept, and whole-unit targets are shown separately. Outputs are assumption-based planning estimates, not accounting, tax, legal or lending advice.',
    '',
  ];
  await writeFile(new URL('llms.txt', dist), out.join('\n'));
  return { pages: pages.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('llms.txt:', await buildLlmsTxt());
}
