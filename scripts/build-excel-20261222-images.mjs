// Cover image for the 2026-12-22 Excel margin guide: a spreadsheet showing the guide's own example.
import sharp from 'sharp';
const cols = [[60, 60, ''], [120, 300, 'A'], [420, 220, 'B'], [640, 220, 'C'], [860, 280, 'D']];
const rows = [['1', 'Product', 'Price', 'Cost', 'Margin'], ['2', 'T-shirt', '$25', '$10', '60%'], ['3', 'Hoodie', '$60', '$33', '45%'], ['4', 'Cap', '$20', '$14', '30%']];
const text = (x, y, size, fill, value, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${value}</text>`;
let grid = '';
cols.forEach(([x, w, letter]) => { grid += `<rect x="${x}" y="260" width="${w}" height="44" fill="#e3e8e5" stroke="#c3ccc7"/>${text(x + w / 2, 291, 24, '#4c5a53', letter, 'text-anchor="middle"')}`; });
rows.forEach((row, r) => cols.forEach(([x, w], c) => {
  const y = 304 + r * 74, head = r === 0, active = r === 1 && c === 4;
  const fill = c === 0 ? '#e3e8e5' : head ? '#1d6f42' : c === 4 ? '#e2f3e8' : '#ffffff';
  grid += `<rect x="${x}" y="${y}" width="${w}" height="74" fill="${fill}" stroke="#c3ccc7"/>`;
  const color = c === 0 ? '#4c5a53' : head ? '#ffffff' : c === 4 ? '#14532f' : '#1c2a23';
  grid += c < 2 ? text(c === 0 ? x + w / 2 : x + 22, y + 49, c === 0 ? 24 : 34, color, row[c], c === 0 ? 'text-anchor="middle"' : head ? 'font-weight="700"' : '')
    : text(x + w - 22, y + 49, active ? 38 : 34, color, row[c], `text-anchor="end"${head || c === 4 ? ' font-weight="700"' : ''}`);
}));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="DejaVu Sans, Arial, sans-serif"><rect width="1200" height="675" fill="#1d6f42"/>${text(60, 96, 52, '#ffffff', 'Profit margin formula in Excel', 'font-weight="700"')}<rect x="60" y="150" width="1080" height="84" rx="6" fill="#ffffff"/>${text(88, 205, 34, '#6b7a72', 'fx', 'font-style="italic"')}<line x1="150" y1="164" x2="150" y2="220" stroke="#c3ccc7" stroke-width="2"/>${text(176, 206, 42, '#14532f', '=(B2-C2)/B2', 'font-weight="700" font-family="DejaVu Sans Mono, monospace"')}${grid}<rect x="860" y="378" width="280" height="74" fill="none" stroke="#f2b632" stroke-width="7"/><rect x="1131" y="443" width="18" height="18" fill="#f2b632"/>${text(60, 648, 24, '#d7eadf', 'Fictional example · mybreakeven.com')}</g></svg>`;
const buf = Buffer.from(svg), out = 'public/images/blog/profit-margin-formula-excel-20261222';
await sharp(buf).webp({quality: 86}).toFile(`${out}.webp`);
await sharp(buf).resize(800).webp({quality: 84}).toFile(`${out}-800.webp`);
await sharp(buf).resize(400).webp({quality: 82}).toFile(`${out}-400.webp`);
await sharp(buf).png().toFile('/tmp/cover.png');
