// Covers for the 2026-12-30 guides. Each is its own scene: a till receipt, a groomer's day planner and a wall of machines.
import sharp from 'sharp';
const t = (x, y, value, size, fill, weight = 400, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${value}</text>`;
const mono = 'font-family="DejaVu Sans Mono, monospace"', end = 'text-anchor="end"', mid = 'text-anchor="middle"';

// 1. Receipt beside a coffee cup
const lines = [['Rent', '$4,500'], ['Base wages', '$6,500'], ['Other fixed bills', '$4,000'], ['2,600 orders', '$11,700']];
let zig = 'M650 40 H1110 V622';
for (let x = 1110; x > 650; x -= 23) zig += ` L${x - 11.5} 640 L${x - 23} 622`;
const coffee = `<rect width="1200" height="675" fill="#3b2417"/><rect y="560" width="1200" height="115" fill="#6f4528"/>
<ellipse cx="300" cy="582" rx="215" ry="30" fill="#24140b"/><ellipse cx="300" cy="570" rx="205" ry="28" fill="#f6ead9"/>
<path d="M425 345 Q525 345 515 425 Q505 495 405 485" fill="none" stroke="#fffaf2" stroke-width="26"/>
<path d="M150 310 H450 Q450 560 340 560 H260 Q150 560 150 310 Z" fill="#fffaf2"/><ellipse cx="300" cy="310" rx="150" ry="34" fill="#fffaf2"/><ellipse cx="300" cy="312" rx="132" ry="26" fill="#8a5a34"/><path d="M300 330 C240 312 262 296 300 306 C338 296 360 312 300 330 Z" fill="#f1dcc0"/>
${t(60, 105, 'Coffee shop', 58, '#fff3e0', 700)}${t(60, 172, 'monthly expenses', 50, '#f0b35a', 700)}
<path d="${zig} Z" fill="#fffdf8"/>${t(880, 100, 'ONE MONTH OF BILLS', 28, '#3b2417', 700, `${mono} ${mid}`)}<line x1="685" y1="128" x2="1075" y2="128" stroke="#3b2417" stroke-width="2" stroke-dasharray="9 7"/>
${lines.map(([a, b], i) => t(685, 188 + i * 66, a, 24, '#3b2417', 400, mono) + t(1075, 188 + i * 66, b, 26, '#3b2417', 700, `${mono} ${end}`)).join('')}
<line x1="685" y1="424" x2="1075" y2="424" stroke="#3b2417" stroke-width="2" stroke-dasharray="9 7"/>${t(685, 492, 'TOTAL', 34, '#a3440d', 700, mono)}${t(1075, 494, '$26,700', 44, '#a3440d', 700, `${mono} ${end}`)}${t(880, 566, 'Example café, 100 orders a day', 20, '#6b5243', 400, mid)}`;

// 2. Day planner with four dogs
const dog = (x, y, c, curly) => `<g transform="translate(${x} ${y})"><ellipse cx="52" cy="44" rx="40" ry="22" fill="${c}"/><rect x="20" y="52" width="11" height="32" rx="5" fill="${c}"/><rect x="74" y="52" width="11" height="32" rx="5" fill="${c}"/><circle cx="98" cy="24" r="19" fill="${c}"/><ellipse cx="114" cy="29" rx="12" ry="8" fill="${c}"/><ellipse cx="88" cy="27" rx="7" ry="15" fill="#00000033"/><circle cx="102" cy="20" r="3" fill="#1b2a33"/><circle cx="124" cy="27" r="3.5" fill="#1b2a33"/><path d="M14 38 Q-8 22 0 6" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>${curly ? [18, 34, 50, 66, 82].map(cx => `<circle cx="${cx}" cy="26" r="11" fill="${c}"/>`).join('') : ''}</g>`;
const slots = [['9:00', '#e0a458', false], ['10:30', '#b9855b', true], ['1:00', '#8d99a6', false], ['2:30', '#e8d3b0', true]];
const groomer = `<rect width="1200" height="675" fill="#d8f0ec"/>${t(60, 100, 'How many dogs a day', 54, '#0d4a46', 700)}${t(60, 160, 'should a groomer groom?', 54, '#0d4a46', 700)}
<rect x="60" y="205" width="690" height="425" rx="18" fill="#ffffff"/><rect x="60" y="205" width="690" height="50" rx="18" fill="#12827a"/><rect x="60" y="235" width="690" height="20" fill="#12827a"/>${t(405, 240, 'TODAY: 4 DOGS, 90 MINUTES EACH', 23, '#ffffff', 700, mid)}
${slots.map(([time, c, curly], i) => { const y = 255 + i * 93; return `<line x1="60" y1="${y + 93}" x2="750" y2="${y + 93}" stroke="#d5e6e3" stroke-width="${i === 3 ? 0 : 2}"/>${t(90, y + 58, time, 30, '#0d4a46', 700)}<rect x="215" y="${y + 10}" width="505" height="74" rx="12" fill="#eef8f6"/><g transform="translate(240 ${y + 12}) scale(.82)">${dog(0, 0, c, curly)}</g>${t(385, y + 57, curly ? 'Curly coat' : 'Short coat', 26, '#0d4a46')}${t(690, y + 58, '$85', 32, '#12827a', 700, end)}`; }).join('')}
<circle cx="970" cy="420" r="195" fill="#0d4a46"/>${t(970, 325, 'To make', 28, '#bfe6e0', 400, mid)}${t(970, 385, '$5,000 a month', 38, '#ffffff', 700, mid)}${t(970, 478, '4.5', 92, '#ffd166', 700, mid)}${t(970, 525, 'dogs a day', 32, '#ffffff', 700, mid)}`;

// 3. Wall of 31 vending machines
const cols = ['#e4572e', '#2e86ab', '#f3a712', '#4b9b6e'];
const machine = (x, y, c) => `<g transform="translate(${x} ${y})"><rect width="82" height="112" rx="7" fill="${c}"/><rect x="8" y="9" width="48" height="76" rx="3" fill="#0f1b2d"/>${[0, 1, 2].map(r => [0, 1, 2].map(k => `<rect x="${12 + k * 14}" y="${14 + r * 24}" width="10" height="16" rx="2" fill="${cols[(r + k) % 4]}"/>`).join('')).join('')}<rect x="62" y="20" width="13" height="20" rx="2" fill="#d9f0ff"/><rect x="62" y="48" width="13" height="5" fill="#ffffff"/><rect x="8" y="92" width="48" height="12" rx="3" fill="#00000055"/></g>`;
let wall = '';
for (let i = 0; i < 31; i++) wall += machine(60 + (i % 11) * 99, 262 + Math.floor(i / 11) * 124, cols[(i + Math.floor(i / 11)) % 4]);
const vending = `<rect width="1200" height="675" fill="#14213d"/>${t(60, 100, 'How many vending machines', 50, '#ffffff', 700)}${t(60, 162, 'for $5,000 a month?', 50, '#ffffff', 700)}${t(1140, 160, '31', 128, '#fca311', 700, end)}${t(1140, 212, 'at $162.66 profit each', 26, '#cfd8ea', 400, end)}${t(60, 215, 'Example: 10 sales a day per machine', 25, '#cfd8ea')}${wall}`;

for (const [name, body] of [['coffee-shop-monthly-expenses', coffee], ['how-many-dogs-should-a-groomer-groom-a-day', groomer], ['how-many-vending-machines-to-make-5000-a-month', vending]]) {
  const buf = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="DejaVu Sans, Arial, sans-serif">${body}</g></svg>`), out = `public/images/blog/${name}-${name.includes('vending') ? '20270102' : '20261230'}`;
  await sharp(buf).webp({quality:86}).toFile(`${out}.webp`);
  await sharp(buf).resize(800).webp({quality:84}).toFile(`${out}-800.webp`);
  await sharp(buf).resize(400).webp({quality:82}).toFile(`${out}-400.webp`);
}
