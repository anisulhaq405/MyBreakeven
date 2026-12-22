import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync, readFileSync, statSync} from 'node:fs';
import AuthorityPage from './AuthorityPages.jsx';
import {cleaningPnlMeta} from './cleaningPnlTemplate20261222.js';
import {routeEntryForPath} from './routeEntries.js';
import {blogPostMap} from './content/blogs/index.js';

const route = 'resources/cleaning-business-profit-and-loss-template';
const data = JSON.parse(readFileSync('scripts/data/cleaning-pnl-example.json', 'utf8'));
const sum = list => list.reduce((a, b) => a + b, 0);
const month = (group, i) => sum(Object.values(data[group]).map(row => row[i]));
const year = group => sum(Object.values(data[group]).map(sum));
const usd = value => '$' + value.toLocaleString('en-US');
const pct = value => (value * 100).toFixed(1) + '%';
const html = renderToStaticMarkup(<AuthorityPage path={'/' + route}/>);

describe('cleaning business profit and loss template', () => {
  it('renders one H1 and only links to files that exist', () => {
    const [title, description] = cleaningPnlMeta[route];
    expect(title.length).toBeLessThanOrEqual(60); expect(description.length).toBeGreaterThanOrEqual(120); expect(description.length).toBeLessThanOrEqual(160);
    expect(routeEntryForPath('/' + route)).toBe('src/routes/AuthorityRoute.jsx');
    expect(html.match(/<h1/g)).toHaveLength(1);
    for (const [, file] of html.matchAll(/(?:href|src)="(\/(?:downloads|images)\/[^"]+)"/g)) { expect(existsSync('public' + file), file).toBe(true); expect(statSync('public' + file).size).toBeGreaterThan(1000); }
  });
  it('shows the same figures as the example in the download', () => {
    const net = year('sales') - year('refunds'), direct = year('direct'), overhead = year('overhead'), draws = sum(data.ownerDraws);
    const gross = net - direct, profit = gross - overhead;
    expect([net, gross, profit, profit - draws]).toEqual([167070, 76641, 55961, 20961]);
    for (const value of [net, direct, gross, overhead, profit, draws, profit - draws]) expect(html, value).toContain(usd(value));
    for (const value of [gross, overhead, profit, draws, profit - draws]) expect(html, value).toContain(pct(value / net));
    for (const name of ['Cleaner wages', 'Employer payroll taxes', 'Subcontractors', 'Cleaning supplies', 'Mileage and fuel']) { expect(html).toContain(usd(sum(data.direct[name]))); expect(html).toContain(pct(sum(data.direct[name]) / net)); }
    const labor = sum(['Cleaner wages', 'Employer payroll taxes', 'Subcontractors'].map(name => sum(data.direct[name])));
    expect(html).toContain(pct(labor / net)); expect(html).toContain('$' + (net / sum(data.paidHours)).toFixed(2));
    expect(html).toContain(usd(Math.round(overhead / (gross / net)))); expect(html).toContain(usd(Math.round(overhead / (gross / net) / 12)));
  });
  it('tells the February to March story from the example months', () => {
    const at = i => { const net = month('sales', i) - month('refunds', i); return [net, net - month('direct', i) - month('overhead', i)]; };
    expect(at(1)).toEqual([12120, 4070]); expect(at(2)).toEqual([13500, 3770]);
    expect([data.overhead['Accounting and legal'][2], data.overhead['Advertising and lead fees'][2], data.direct.Subcontractors[2]]).toEqual([450, 600, 400]);
  });
  it('splits the year by service without losing sales or costs', () => {
    const services = Object.values(data.service), total = key => sum(services.map(s => s[key]));
    expect(total('sales')).toBe(year('sales'));
    expect(total('labor') + total('supplies') + total('travel')).toBe(year('direct'));
    for (const s of services) expect(html).toContain(pct((s.sales - s.labor - s.supplies - s.travel) / s.sales));
  });
  it('is linked from related cleaning guides', () => {
    for (const slug of ['cleaning-business-monthly-expenses', 'is-a-cleaning-business-profitable', 'how-to-start-a-cleaning-business']) expect(blogPostMap[slug].html).toContain(`/${route}/`);
  });
});
