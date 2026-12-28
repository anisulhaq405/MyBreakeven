// Illustration for the small business benchmark calculator: $100 of sales cut into parts, one business beside its IRS average.
// Amounts are whole dollars from the page's worked example and the IRS group used there.
import sharp from 'sharp';
import {benchmark} from '../src/benchmarkEngine.js';
import {benchmarkExample} from '../src/benchmarkExample.js';

const r = benchmark(benchmarkExample);
const share = key => r.lines.find(line => line.key === key);
const parts = [['Staff', 'people', '#1d4ed8'], ['Materials', 'materials', '#0f766e'], ['Vehicle', 'vehicle', '#7c3aed'], ['Ads', 'advertising', '#ea580c']];
const column = side => {
  const list = parts.map(([name, key, color]) => [name, share(key)[side] * 100, color]);
  const kept = (side === 'share' ? r.margin : r.average) * 100;
  const other = 100 - kept - list.reduce((sum, item) => sum + item[1], 0);
  return [...list, ['Other bills', other, '#64748b'], ['Profit', kept, '#15803d']];
};
const t = (x, y, s, size, fill, weight = 700, anchor = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
const TOP = 176, H = 440, GAP = 5;
const stack = (x, w, list) => {
  let y = TOP;
  return list.map(([name, value, color]) => {
    const h = value / 100 * (H - GAP * (list.length - 1));
    const mid = y + h / 2, small = h < 26;
    const out = `<rect x="${x}" y="${y}" width="${w}" height="${Math.max(h, 5)}" rx="${small ? 2 : 8}" fill="${color}"/>` + (small
      ? `<path d="M${x + w} ${mid} h26" stroke="${color}" stroke-width="3"/>${t(x + w + 34, mid + 9, `${name} $${Math.round(value)}`, 26, '#e2e8f0')}`
      : t(x + 20, mid + 10, name, 27, '#ffffff', 600) + t(x + w - 20, mid + 11, '$' + Math.round(value), 32, '#ffffff', 800, 'end'));
    y += h + GAP;
    return out;
  }).join('');
};
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="Inter, Arial, sans-serif"><rect width="1200" height="675" fill="#172b45"/>
  ${t(60, 76, 'Where does $100 of sales go?', 50, '#ffffff', 800)}
  ${t(60, 148, 'A cleaning business', 30, '#bfdbfe')}${t(500, 148, 'Average in its IRS group', 30, '#bfdbfe')}
  ${stack(60, 380, column('share'))}${stack(500, 380, column('typical'))}
  ${t(910, 206, 'Look here first', 30, '#ffffff', 800)}${[['Staff', 'people'], ['Ads', 'advertising']].map(([name, key], i) => t(910, 262 + i * 214, `${name}: $${Math.round(share(key).share * 100) - Math.round(share(key).typical * 100)} more`, 30, '#fdba74', 800) + t(910, 296 + i * 214, 'for every $100', 24, '#cbd5e1', 500)).join('')}
  ${t(60, 656, 'IRS data, tax year 2023', 22, '#94a3b8', 500)}</g></svg>`;
for (const width of [1200, 800, 400]) await sharp(Buffer.from(svg)).resize(width).webp({quality: 86}).toFile(`public/images/tools/small-business-benchmark-calculator-20261228${width === 1200 ? '' : '-' + width}.webp`);
