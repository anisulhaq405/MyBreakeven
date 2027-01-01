// Covers for the 2027-01-02 pages. Each is its own scene: a buffet, a driveway wash and a street with three coffee stands.
import sharp from 'sharp';
const t = (x, y, value, size, fill, weight = 400, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${value}</text>`;
const mid = 'text-anchor="middle"', end = 'text-anchor="end"';

// 1. Buffet table from the front, a label card under every dish
const card = (x, a, b) => `<rect x="${x - 95}" y="480" width="190" height="96" rx="8" fill="#ffffff" stroke="#b3361e" stroke-width="3"/>${t(x, 522, a, 33, '#4a140a', 700, mid)}${t(x, 558, b, 25, '#5d4037', 400, mid)}`;
const tray = (x, inside) => `<path d="M${x - 95} 340 H${x + 95} L${x + 78} 405 H${x - 78} Z" fill="#aeb8c0"/><rect x="${x - 102}" y="328" width="204" height="16" rx="8" fill="#dfe5e9"/>${inside}`;
const cateringScene = `<rect width="1200" height="675" fill="#fbe9d7"/><rect width="1200" height="120" fill="#b3361e"/>${t(60, 80, 'How much food for 50 guests?', 54, '#ffffff', 700)}
${t(60, 175, '40 adults and 10 children, buffet', 34, '#4a140a')}
<rect y="405" width="1200" height="270" fill="#ffffff"/><path d="M0 405 ${[...Array(12)].map((_, i) => `q50 46 100 0`).join(' ')} V405 Z" fill="#f2cdbd"/><rect y="398" width="1200" height="14" fill="#e0b49f"/>
${tray(140, [0, 1, 2, 3, 4].map(i => `<ellipse cx="${72 + i * 34}" cy="${318 - (i % 2) * 14}" rx="30" ry="17" fill="${i % 2 ? '#8c4a2b' : '#a65a36'}"/>`).join(''))}
${tray(370, [0, 1, 2, 3].map(i => `<path d="M${298 + i * 40} 322 q20 -46 46 -12 q6 18 -14 18 Z" fill="${i % 2 ? '#e0a44c' : '#d08c33'}"/>`).join(''))}
<g>${[0, 1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="${540 + (i % 4) * 40 + (i > 3 ? 20 : 0)}" cy="${i > 3 ? 340 : 374}" rx="27" ry="21" fill="#d9a05b"/><path d="M${524 + (i % 4) * 40 + (i > 3 ? 20 : 0)} ${i > 3 ? 334 : 368} q16 -12 32 0" stroke="#fbe2b8" stroke-width="4" fill="none"/>`).join('')}</g>
<path d="M735 330 H925 Q915 400 830 400 Q745 400 735 330 Z" fill="#7fa8bd"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${762 + i * 34}" cy="${318 - (i % 2) * 12}" r="24" fill="${i % 2 ? '#5f9e3b' : '#83bd56'}"/>`).join('')}<circle cx="806" cy="304" r="12" fill="#d8392b"/><circle cx="870" cy="310" r="12" fill="#d8392b"/>
${[0, 1, 2].map(i => `<path d="M${990 + i * 58} 300 H${1034 + i * 58} L${1028 + i * 58} 400 H${996 + i * 58} Z" fill="#f6b73c" opacity=".9"/><path d="M${1016 + i * 58} 310 L${1030 + i * 58} 262" stroke="#b3361e" stroke-width="6"/><circle cx="${1006 + i * 58}" cy="326" r="7" fill="#ffffff" opacity=".8"/>`).join('')}
${card(140, '15.5 lb', 'raw pork')}${card(370, '13 lb', 'raw chicken')}${card(600, '75', 'bread rolls')}${card(830, '50 cups', 'salad')}${card(1068, '150', 'drinks')}
${t(600, 634, 'Example food cost: $7.86 per guest', 33, '#b3361e', 700, mid)}`;

// 2. Driveway wash: van, hose, soapy car and a job board
const bubble = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" opacity=".9"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 4}" fill="#bfe6f5"/>`;
const washScene = `<rect width="1200" height="675" fill="#bfe3f2"/><rect y="455" width="1200" height="220" fill="#c9ccd1"/><path d="M0 455 H1200" stroke="#9aa0a8" stroke-width="5"/>${t(60, 88, 'What is left from a $45 wash?', 54, '#0d3b52', 700)}
<path d="M50 490 V270 Q50 245 75 245 H285 L345 340 L372 352 V490 Z" fill="#ffffff"/><path d="M268 268 L320 345 H245 V268 Z" fill="#7cc0dc"/><rect x="50" y="395" width="322" height="26" fill="#1c7fa6"/>${t(148, 345, 'WASH', 42, '#1c7fa6', 700, mid)}<circle cx="118" cy="492" r="37" fill="#2b2f36"/><circle cx="118" cy="492" r="16" fill="#c9ccd1"/><circle cx="305" cy="492" r="37" fill="#2b2f36"/><circle cx="305" cy="492" r="16" fill="#c9ccd1"/>
<path d="M345 455 Q395 590 455 560 T520 430" stroke="#1f8f5f" stroke-width="10" fill="none"/><path d="M512 436 L540 404" stroke="#2b2f36" stroke-width="16"/>${[0, 1, 2].map(i => `<path d="M548 ${398 - i * 9} L${600 + i * 8} ${382 - i * 30}" stroke="#ffffff" stroke-width="5" stroke-dasharray="10 9"/>`).join('')}
<path d="M560 515 V440 Q562 415 595 408 L635 340 Q645 322 668 322 H765 Q785 322 796 338 L836 406 Q872 412 872 446 V515 Z" fill="#d6332f"/><path d="M650 350 H706 V404 H618 Z M720 350 H768 L802 404 H720 Z" fill="#d7eef7"/><circle cx="632" cy="517" r="38" fill="#2b2f36"/><circle cx="632" cy="517" r="17" fill="#dfe3e7"/><circle cx="802" cy="517" r="38" fill="#2b2f36"/><circle cx="802" cy="517" r="17" fill="#dfe3e7"/>
${[[590, 400, 20], [622, 418, 15], [690, 318, 22], [728, 312, 17], [760, 322, 21], [840, 420, 20], [862, 445, 14], [700, 440, 17], [735, 452, 22], [668, 455, 13], [655, 335, 14]].map(b => bubble(...b)).join('')}<ellipse cx="716" cy="566" rx="175" ry="15" fill="#e8f6fb"/>
<rect x="915" y="140" width="240" height="380" rx="14" fill="#fffdf4" stroke="#0d3b52" stroke-width="5"/>${[['Price', '$45.00'], ['Supplies', '−$2.70'], ['Driving', '−$6.12'], ['Card fee', '−$1.61']].map(([a, b], i) => `${t(933, 198 + i * 52, a, 22, '#22303c')}${t(1138, 198 + i * 52, b, 23, '#22303c', 700, end)}`).join('')}<path d="M933 380 H1138" stroke="#0d3b52" stroke-width="4"/>${t(1035, 424, 'Left for you', 27, '#22303c', 400, mid)}${t(1035, 486, '$34.57', 52, '#1f7a4d', 700, mid)}<rect x="960" y="520" width="14" height="80" fill="#0d3b52"/><rect x="1096" y="520" width="14" height="80" fill="#0d3b52"/>`;

// 3. Street with cart, kiosk and drive-through, growing in size
const cup = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0 H44 L37 58 H7 Z" fill="#ffffff"/><rect x="-4" y="-10" width="52" height="12" rx="5" fill="#5b3a29"/><rect x="5" y="20" width="34" height="18" fill="#c98b4e"/></g>`;
const awning = (x, y, w, c) => [...Array(Math.round(w / 30))].map((_, i) => `<path d="M${x + i * 30} ${y} h30 v34 q-15 18 -30 0 Z" fill="${i % 2 ? '#ffffff' : c}"/>`).join('');
const sign = (x, a, b) => `<rect x="${x - 140}" y="545" width="280" height="102" rx="10" fill="#2f2018"/>${t(x, 590, a, 29, '#f3d9b1', 400, mid)}${t(x, 632, b, 31, '#ffffff', 700, mid)}`;
const standScene = `<rect width="1200" height="675" fill="#f7dfc0"/><circle cx="1085" cy="150" r="52" fill="#f6b73c"/><rect y="500" width="1200" height="175" fill="#8b7765"/><rect y="490" width="1200" height="14" fill="#6c5a4a"/>${t(60, 88, 'Three ways to start a coffee stand', 52, '#3b2418', 700)}
<path d="M200 190 L90 260 H310 Z" fill="#2f8f6b"/><path d="M200 190 L160 260 H240 Z" fill="#ffffff"/><rect x="196" y="258" width="8" height="100" fill="#6c5a4a"/><rect x="100" y="356" width="200" height="100" rx="8" fill="#a8562f"/><rect x="88" y="344" width="224" height="16" rx="6" fill="#5b3a29"/><circle cx="145" cy="468" r="26" fill="#2b2f36"/><circle cx="255" cy="468" r="26" fill="#2b2f36"/><rect x="118" y="300" width="68" height="44" rx="6" fill="#aeb8c0"/><rect x="130" y="326" width="42" height="18" fill="#5d6872"/>${cup(232, 296, .8)}
<rect x="420" y="250" width="260" height="242" fill="#e7c08a"/><rect x="408" y="232" width="284" height="22" fill="#5b3a29"/>${awning(415, 254, 270, '#c8442f')}<rect x="450" y="318" width="200" height="82" fill="#5b3a29"/><rect x="440" y="398" width="220" height="14" fill="#3b2418"/>${cup(475, 338)}${cup(575, 338)}${t(550, 462, 'COFFEE', 36, '#5b3a29', 700, mid)}
<rect x="800" y="205" width="225" height="287" fill="#6d8ea0"/><path d="M780 205 H1180 V182 H780 Z" fill="#2c4553"/><rect x="1150" y="205" width="16" height="287" fill="#2c4553"/><rect x="935" y="288" width="80" height="84" fill="#fdf3dc"/><rect x="928" y="370" width="98" height="12" fill="#2c4553"/><rect x="822" y="288" width="86" height="130" fill="#3b2418"/>${[0, 1, 2, 3].map(i => `<rect x="834" y="${304 + i * 27}" width="${i % 2 ? 44 : 60}" height="9" fill="#f3d9b1"/>`).join('')}${cup(958, 306, .7)}
<path d="M1030 480 V440 Q1034 424 1054 420 L1072 388 H1128 L1150 420 Q1172 424 1172 446 V480 Z" fill="#e0a02e"/><path d="M1080 396 H1122 L1138 420 H1066 Z" fill="#d7eef7"/><circle cx="1064" cy="482" r="20" fill="#2b2f36"/><circle cx="1140" cy="482" r="20" fill="#2b2f36"/>
${sign(200, 'Cart', 'about $17,000')}${sign(550, 'Kiosk', 'from $25,000')}${sign(975, 'Drive-through', 'from $80,000')}`;

for (const [folder, name, body] of [['tools', 'catering-food-quantity-calculator', cateringScene], ['blog', 'mobile-car-wash-prices', washScene], ['blog', 'how-much-does-it-cost-to-start-a-coffee-stand', standScene]]) {
  const buf = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="DejaVu Sans, Arial, sans-serif">${body}</g></svg>`), out = `public/images/${folder}/${name}-20270102`;
  await sharp(buf).webp({quality: 86}).toFile(`${out}.webp`);
  await sharp(buf).resize(800).webp({quality: 84}).toFile(`${out}-800.webp`);
  await sharp(buf).resize(400).webp({quality: 82}).toFile(`${out}-400.webp`);
}
