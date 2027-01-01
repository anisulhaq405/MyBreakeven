// Covers for the 2027-01-01 pages. Each is its own scene: a lot plan, a conveyor of cash and an ATM receipt.
import sharp from 'sharp';
const t = (x, y, value, size, fill, weight = 400, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${value}</text>`;
const mid = 'text-anchor="middle"', end = 'text-anchor="end"';

// 1. Lot plan seen from above (1 ft = 6 px: 120 x 60 ft)
const stripes = [...Array(15)].map((_, i) => `<rect x="${60 + i * 48}" y="210" width="24" height="360" fill="#ffffff" opacity=".09"/>`).join('');
const tree = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2c6b2f"/><circle cx="${x - r / 4}" cy="${y - r / 4}" r="${r * .6}" fill="#4b9447"/>`;
const lawnScene = `<rect width="1200" height="675" fill="#f4efe2"/>${t(60, 92, 'How big is the lawn?', 56, '#1b3a0f', 700)}
<rect x="60" y="210" width="720" height="360" fill="#6fae46"/>${stripes}
<rect x="300" y="260" width="240" height="210" fill="#b5533f"/><path d="M300 260 L420 365 L540 260 M300 470 L420 365 L540 470" stroke="#8c3b2b" stroke-width="5" fill="none"/>${t(420, 440, 'House 1,400', 27, '#ffffff', 700, mid)}
<rect x="540" y="330" width="240" height="120" fill="#9aa0a6"/>${t(660, 400, 'Driveway 800', 27, '#1f2933', 700, mid)}
<rect x="210" y="300" width="90" height="72" fill="#d9c7a3"/>${t(255, 346, '180', 27, '#3b2f16', 700, mid)}
${tree(120, 270, 34)}${tree(150, 510, 28)}${tree(700, 260, 30)}
<path d="M60 180 H780 M60 168 V192 M780 168 V192" stroke="#1b3a0f" stroke-width="4"/><rect x="350" y="150" width="140" height="50" fill="#f4efe2"/>${t(420, 190, '120 ft', 34, '#1b3a0f', 700, mid)}
<path d="M60 605 H780" stroke="#c9bfa5" stroke-width="3" stroke-dasharray="14 10"/>${t(420, 645, '60 ft deep', 30, '#1b3a0f', 700, mid)}
<rect x="830" y="150" width="320" height="465" rx="16" fill="#ffffff" stroke="#3f7d20" stroke-width="4"/>${[['Whole lot', '7,200'], ['House', '−1,400'], ['Driveway', '−800'], ['Patio', '−180']].map(([a, b], i) => `${t(860, 215 + i * 62, a, 29, '#33412b')}${t(1120, 215 + i * 62, b, 31, '#33412b', 700, end)}`).join('')}<line x1="860" y1="432" x2="1120" y2="432" stroke="#3f7d20" stroke-width="5"/>${t(990, 480, 'Lawn', 30, '#33412b', 400, mid)}${t(990, 540, '4,820', 62, '#3f7d20', 700, mid)}${t(990, 582, 'square feet', 28, '#33412b', 400, mid)}`;

// 2. Packing machine on a conveyor: cash in, costs out
const box = (x, c, a, b) => `<rect x="${x}" y="398" width="170" height="112" rx="6" fill="${c}"/><rect x="${x + 72}" y="398" width="26" height="112" fill="#ffffff" opacity=".35"/>${t(x + 85, 448, a, 36, '#ffffff', 700, mid)}${t(x + 85, 488, b, 23, '#ffffff', 400, mid)}`;
const inflowScene = `<rect width="1200" height="675" fill="#fdf3dc"/><rect y="590" width="1200" height="85" fill="#e6d3a5"/>${t(60, 92, 'One year of cash from one machine', 50, '#3a2a63', 700)}
<rect x="40" y="510" width="1120" height="34" rx="17" fill="#3d3d4f"/>${[...Array(14)].map((_, i) => `<circle cx="${70 + i * 81.5}" cy="527" r="11" fill="#9a9ab0"/>`).join('')}${[120, 600, 1060].map(x => `<rect x="${x}" y="544" width="26" height="70" fill="#3d3d4f"/>`).join('')}
${box(75, '#2f8f6b', '$40,000', 'cash in')}
<rect x="330" y="170" width="430" height="340" rx="18" fill="#5b43a6"/><rect x="365" y="205" width="360" height="120" rx="10" fill="#1e1740"/>${t(545, 255, 'running costs  −$18,000', 27, '#ffd27a', 400, mid)}${t(545, 300, 'tax  −$2,500', 27, '#ffd27a', 400, mid)}
<rect x="330" y="385" width="60" height="125" fill="#2b2056"/><rect x="700" y="385" width="60" height="125" fill="#2b2056"/>${['#e85d5d', '#f4b942', '#4cc9a0'].map((c, i) => `<circle cx="${480 + i * 65}" cy="375" r="17" fill="${c}"/>`).join('')}${t(545, 460, '$60,000 machine', 30, '#ffffff', 700, mid)}
${box(880, '#d9772b', '$19,500', 'left')}<path d="M785 455 H850 M832 437 L852 455 L832 473" stroke="#3a2a63" stroke-width="8" fill="none"/><path d="M258 455 H312 M294 437 L314 455 L294 473" stroke="#3a2a63" stroke-width="8" fill="none"/>
<rect x="835" y="170" width="305" height="130" rx="14" fill="#ffffff" stroke="#3a2a63" stroke-width="4"/>${t(987, 222, 'Pays for itself in', 27, '#3a2a63', 400, mid)}${t(987, 275, '3.1 years', 44, '#3a2a63', 700, mid)}`;

// 3. ATM receipt for a month
const line = (y, a, b, c = '#22303c', w = 400) => `${t(700, y, a, 29, c, w)}${t(1090, y, b, 30, c, 700, end)}`;
const atmScene = `<rect width="1200" height="675" fill="#123a5a"/><rect x="0" y="0" width="1200" height="120" fill="#0c2a42"/>${t(60, 82, 'What does one ATM make in a month?', 48, '#ffffff', 700)}
<path d="M90 675 V205 Q90 170 125 170 H505 Q540 170 540 205 V675 Z" fill="#e7edf2"/><rect x="135" y="205" width="360" height="70" rx="8" fill="#d6332f"/>${t(315, 255, 'ATM', 46, '#ffffff', 700, mid)}
<rect x="150" y="300" width="220" height="150" rx="8" fill="#0f6e84"/>${t(260, 360, 'Fee $3.00', 31, '#ffffff', 700, mid)}${t(260, 408, 'Continue?', 27, '#c9f2fb', 400, mid)}
${[0, 1, 2, 3].flatMap(r => [0, 1, 2].map(c => `<rect x="${395 + c * 34}" y="${306 + r * 36}" width="26" height="27" rx="4" fill="#8fa3b1"/>`)).join('')}
<rect x="150" y="490" width="330" height="24" rx="6" fill="#22303c"/><rect x="185" y="502" width="260" height="110" fill="#7fb77e"/><rect x="200" y="516" width="230" height="82" fill="none" stroke="#3d7a45" stroke-width="4"/><circle cx="315" cy="557" r="26" fill="#3d7a45"/>${t(315, 569, '$', 34, '#e5f5e4', 700, mid)}
<path d="M660 160 H1130 V625 ${[...Array(10)].map((_, i) => `L${1130 - 47 * i - 23.5} ${605} L${1130 - 47 * (i + 1)} 625`).join(' ')} Z" fill="#ffffff"/>
${t(895, 212, '180 withdrawals', 32, '#22303c', 700, mid)}<path d="M700 238 H1090" stroke="#9fb0bc" stroke-width="3" stroke-dasharray="8 7"/>
${line(288, 'Money in', '$585.00', '#1f7a4d')}${line(338, 'Store’s share', '−$90.00')}${line(388, 'Bills', '−$105.00')}${line(438, 'Trips and cash', '−$47.28')}
<path d="M700 465 H1090" stroke="#9fb0bc" stroke-width="3" stroke-dasharray="8 7"/>${t(895, 512, 'Owner keeps', 29, '#22303c', 400, mid)}${t(895, 572, '$342.72', 58, '#d6332f', 700, mid)}`;

for (const [folder, name, body, date = '20270101'] of [['tools', 'lawn-area-calculator', lawnScene], ['blog', 'annual-net-cash-inflow', inflowScene], ['blog', 'how-much-do-atm-machines-make', atmScene, '20270102']]) {
  const buf = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="DejaVu Sans, Arial, sans-serif">${body}</g></svg>`), out = `public/images/${folder}/${name}-${date}`;
  await sharp(buf).webp({quality: 86}).toFile(`${out}.webp`);
  await sharp(buf).resize(800).webp({quality: 84}).toFile(`${out}-800.webp`);
  await sharp(buf).resize(400).webp({quality: 82}).toFile(`${out}-400.webp`);
}
