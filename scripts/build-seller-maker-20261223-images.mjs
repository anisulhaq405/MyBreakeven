// Illustrations for the December 23, 2026 calculators: Poshmark, Mercari, candle and dog grooming.
// Each picture is drawn for its own topic; figures match the worked example on the page.
import {mkdir} from 'node:fs/promises';
import sharp from 'sharp';

const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const t = (x, y, s, size, fill, weight = 700, anchor = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const page = body => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="Inter, Arial, sans-serif">${body}</g></svg>`;

// ---------- Poshmark: a denim jacket on a closet rail, its price tag cut into fee, costs and profit ----------
const hanger = (x, c) => `<path d="M${x} 58 q0 -20 16 -20 q16 0 16 16 q0 12 -16 18 V92" stroke="#64748b" stroke-width="6" fill="none"/><path d="M${x + 16} 90 L${x - 34} 128 V470 H${x + 66} V128 Z" fill="${c}"/>`;
const stitch = d => `<path d="${d}" stroke="#fbbf24" stroke-width="3" stroke-dasharray="8 6" fill="none"/>`;
const jacket = `<path d="M300 34 q0 -22 18 -22 q18 0 18 18 q0 14 -18 20 V84" stroke="#475569" stroke-width="7" fill="none"/>
  <path d="M242 112 L168 146 Q144 158 138 186 L104 440 Q102 456 118 458 L166 464 Q180 465 182 450 L206 300 V520 Q206 536 222 536 H414 Q430 536 430 520 V300 L454 450 Q456 465 470 464 L518 458 Q534 456 532 440 L498 186 Q492 158 468 146 L394 112 L318 150 Z" fill="#3b6ea5"/>
  <path d="M242 112 L318 84 L394 112 L372 176 L318 146 L264 176 Z" fill="#2f5a8a"/><path d="M318 150 V536" stroke="#264b75" stroke-width="5"/><rect x="206" y="502" width="224" height="34" rx="6" fill="#2f5a8a"/><path d="M106 424 L184 434 L180 462 L104 452 Z M530 424 L452 434 L456 462 L532 452 Z" fill="#2f5a8a"/>
  ${['226 236', '342 236'].map(p => { const [x, y] = p.split(' ').map(Number); return `<path d="M${x} ${y} h68 v66 l-34 18 l-34 -18 z" fill="#4a80ba" stroke="#264b75" stroke-width="3"/><path d="M${x - 3} ${y - 6} h74 v20 l-37 14 l-37 -14 z" fill="#2f5a8a"/><circle cx="${x + 34}" cy="${y + 14}" r="5" fill="#fbbf24"/>`; }).join('')}
  ${stitch('M214 200 H306 M330 200 H422 M214 512 H422')}${[190, 270, 350, 430, 518].map(y => `<circle cx="330" cy="${y}" r="7" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>`).join('')}`;
const slice = (y, h, fill, label, amount, ink = '#ffffff') => `<rect x="650" y="${y}" width="490" height="${h}" fill="${fill}"/>${t(676, y + h / 2 + 9, label, 25, ink, 700)}${t(1114, y + h / 2 + 12, amount, 33, ink, 800, 'end')}`;
const poshmark = page(`<rect width="1200" height="675" fill="#fff1f2"/><rect y="590" width="1200" height="85" fill="#fecdd3"/>
  <g opacity=".5" transform="translate(0 -20)">${hanger(30, '#fda4af')}${hanger(540, '#fcd34d')}</g><rect x="0" y="22" width="622" height="12" rx="6" fill="#94a3b8"/>${jacket}
  <g transform="translate(436 176) rotate(7)"><path d="M0 26 L26 0 H150 V104 H26 L0 78 Z" fill="#ffffff" stroke="#9f1239" stroke-width="4"/><circle cx="24" cy="52" r="8" fill="#9f1239"/>${t(90, 67, '$45', 42, '#4c0519', 800, 'middle')}</g>
  ${t(650, 84, 'You sell it for $45.', 44, '#4c0519', 800)}${t(650, 134, 'What do you keep?', 44, '#9f1239', 800)}
  ${slice(170, 86, '#9f1239', 'Poshmark fee, 20%', '$9.00')}${slice(262, 100, '#fda4af', 'Jacket and packing', '$12.75', '#4c0519')}${slice(368, 128, '#166534', 'Your profit', '$23.25')}
  <rect x="650" y="514" width="490" height="56" rx="10" fill="#ffffff" stroke="#9f1239" stroke-width="2"/>${t(895, 550, 'Accept a 20% offer: profit drops to $14.05', 21, '#4c0519', 700, 'middle')}
  ${t(650, 642, 'Example: offer includes $2 off shipping', 22, '#4c0519', 500)}`);

// ---------- Mercari: a taped parcel on a shipping scale and three ways to handle the label ----------
const option = (y, who, buyer, profit, good) => `<rect x="560" y="${y}" width="590" height="116" rx="16" fill="#ffffff" stroke="${good ? '#4338ca' : '#f59e0b'}" stroke-width="3"/><rect x="560" y="${y}" width="14" height="116" rx="7" fill="${good ? '#4338ca' : '#f59e0b'}"/>${t(600, y + 48, who, 27, '#1e1b4b', 800)}${t(600, y + 88, buyer, 22, '#475569', 500)}${t(1124, y + 58, profit, 40, good ? '#166534' : '#b45309', 800, 'end')}${t(1124, y + 90, 'you keep', 19, '#475569', 500, 'end')}`;
const mercari = page(`<rect width="1200" height="675" fill="#eef2ff"/><rect y="560" width="520" height="115" fill="#c7d2fe"/><rect x="520" y="560" width="680" height="115" fill="#e0e7ff"/>
  <path d="M106 216 L270 164 L444 208 L444 420 L280 478 L106 426 Z" fill="#d6a56b"/><path d="M106 216 L280 262 V478 L106 426 Z" fill="#c08a4e"/><path d="M280 262 L444 208 V420 L280 478 Z" fill="#d6a56b"/><path d="M106 216 L270 164 L444 208 L280 262 Z" fill="#e8c08c"/>
  <path d="M178 194 L352 238 L376 230 L202 184 Z" fill="#a5b4fc"/><path d="M352 238 L376 230 V290 L352 298 Z" fill="#818cf8"/>
  <g transform="matrix(.94 .27 0 1 128 262)"><rect width="136" height="126" rx="6" fill="#ffffff"/><rect x="12" y="12" width="60" height="10" fill="#1e1b4b"/><rect x="12" y="30" width="92" height="7" fill="#94a3b8"/><rect x="12" y="43" width="74" height="7" fill="#94a3b8"/>${[0, 6, 14, 18, 27, 33, 39, 48, 54, 62, 68, 77, 82, 90, 98, 104].map((x, i) => `<rect x="${12 + x}" y="66" width="${i % 3 ? 3 : 5}" height="46" fill="#1e1b4b"/>`).join('')}</g>
  <rect x="64" y="470" width="420" height="22" rx="11" fill="#94a3b8"/><path d="M96 492 H452 L484 604 Q486 616 474 616 H74 Q62 616 64 604 Z" fill="#334155"/><rect x="180" y="516" width="190" height="70" rx="10" fill="#052e16"/>${t(275, 566, '1.00 lb', 40, '#4ade80', 800, 'middle')}
  ${t(560, 84, 'Same $40 item, $7.99 label:', 40, '#1e1b4b', 800)}${t(560, 132, 'who should pay shipping?', 40, '#4338ca', 800)}
  ${option(166, 'Buyer pays shipping', 'Item $40, buyer pays $49.72', '$24.45', true)}${option(298, 'Free shipping', 'Item $40, buyer pays $41.44', '$17.26', false)}${option(430, 'Free shipping, higher price', 'Item $47.99, buyer pays $49.72', '$24.45', true)}
  ${t(560, 612, 'After Mercari’s 10% fee, $10 item cost and $0.75 packing.', 21, '#1e1b4b', 500)}${t(560, 642, 'Buyer totals are before sales tax.', 21, '#1e1b4b', 500)}`);

// ---------- Candle: a jar candle whose wax is layered by cost ----------
const layers = [['Overhead', 1.5, '#fde68a', '$1.50'], ['Test burns', 0.38, '#fcd34d', '$0.38'], ['Your time', 2.5, '#fbbf24', '$2.50'], ['Jar, wick, label, box', 3.6, '#f59e0b', '$3.60'], ['Wax and fragrance', 2.4, '#d97706', '$2.40'], ['Shipping on supplies', 0.6, '#b45309', '$0.60']];
const total = layers.reduce((sum, layer) => sum + layer[1], 0);
let top = 246;
const wax = layers.map(([name, value, fill, amount]) => { const h = 344 * value / total, y = top; top += h; return {name, amount, fill, y, h}; });
const labelY = [262, 306, 350, 424, 512, 582];
const candle = page(`<defs><radialGradient id="glow"><stop offset="0" stop-color="#fde68a" stop-opacity=".95"/><stop offset="1" stop-color="#451a03" stop-opacity="0"/></radialGradient><clipPath id="jar"><path d="M112 246 H388 V566 Q388 590 364 590 H136 Q112 590 112 566 Z"/></clipPath></defs>
  <rect width="1200" height="675" fill="#451a03"/><circle cx="250" cy="150" r="250" fill="url(#glow)"/><rect y="604" width="1200" height="71" fill="#78350f"/><ellipse cx="250" cy="610" rx="190" ry="16" fill="#292524" opacity=".5"/>
  <g clip-path="url(#jar)">${wax.map(l => `<rect x="112" y="${l.y}" width="276" height="${l.h + 1}" fill="${l.fill}"/>`).join('')}</g><ellipse cx="250" cy="246" rx="138" ry="17" fill="#fef3c7"/>
  <path d="M96 172 V568 Q96 606 134 606 H366 Q404 606 404 568 V172" fill="#ffffff" fill-opacity=".08" stroke="#fef3c7" stroke-width="7"/><ellipse cx="250" cy="172" rx="154" ry="20" fill="none" stroke="#fef3c7" stroke-width="7"/><path d="M124 206 V520" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity=".4"/>
  <path d="M250 246 V196" stroke="#1c1917" stroke-width="6"/><path d="M250 74 Q294 138 280 172 Q272 200 250 200 Q228 200 220 172 Q208 136 250 74 Z" fill="#f97316"/><path d="M250 118 Q272 154 264 176 Q260 192 250 192 Q240 192 236 176 Q230 154 250 118 Z" fill="#fef08a"/>
  ${wax.map((l, i) => `<path d="M412 ${l.y + l.h / 2} L450 ${labelY[i] - 8} H468" stroke="${l.fill}" stroke-width="3" fill="none"/>${t(478, labelY[i], l.name, 25, '#fef3c7', 600)}${t(836, labelY[i], l.amount, 26, '#ffffff', 800, 'end')}`).join('')}
  ${t(478, 90, 'What one candle really costs', 44, '#ffffff', 800)}${t(478, 140, '8.5 oz soy candle, batch of 24', 27, '#fde68a', 500)}<path d="M478 196 H836" stroke="#b45309" stroke-width="2"/>
  <g transform="translate(884 196)"><path d="M0 60 L60 0 H250 Q266 0 266 16 V384 Q266 400 250 400 H16 Q0 400 0 384 Z" fill="#fffbeb"/><circle cx="58" cy="58" r="13" fill="#451a03"/>${t(133, 128, 'Costs', 26, '#78350f', 600, 'middle')}${t(133, 176, '$10.98', 48, '#451a03', 800, 'middle')}<path d="M34 208 H232" stroke="#fcd34d" stroke-width="3"/>${t(133, 252, 'Etsy price', 26, '#78350f', 600, 'middle')}${t(133, 326, '$19', 80, '#b45309', 800, 'middle')}${t(133, 370, '$4.91 profit', 26, '#166534', 800, 'middle')}</g>
  ${t(478, 650, 'Example: $20 an hour for your time, 25% target margin', 22, '#fef3c7', 500)}`);

// ---------- Dog grooming: a curly doodle on the table under a grooming arm, with the price menu on the wall ----------
const curls = (list, fill) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');
const swirl = list => list.map(([x, y]) => `<path d="M${x - 9} ${y} a9 9 0 1 1 9 9" stroke="#b7793e" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('');
const legs = [170, 214, 330, 374].map((x, i) => `<rect x="${x}" y="392" width="38" height="96" rx="17" fill="${i % 2 ? '#d9a066' : '#c98d50'}"/>${curls([[x + 19, 474, 26]], i % 2 ? '#dda86f' : '#cf9558')}`).join('');
const dog = `${legs}${curls([[132, 300, 26], [112, 270, 24], [104, 238, 22]], '#dda86f')}
  ${curls([[180, 340, 58], [230, 320, 62], [286, 316, 62], [340, 326, 60], [376, 348, 50], [200, 380, 46], [262, 386, 48], [322, 386, 48], [366, 380, 42]], '#dda86f')}
  ${curls([[374, 288, 44], [392, 248, 42]], '#dda86f')}${curls([[402, 196, 56], [446, 176, 46], [438, 220, 48], [376, 160, 34], [412, 138, 36], [450, 142, 30]], '#e3b27c')}
  ${curls([[352, 190, 28], [342, 222, 30], [340, 254, 26]], '#c98d50')}${curls([[484, 212, 30], [474, 228, 28]], '#efc798')}<ellipse cx="506" cy="200" rx="15" ry="12" fill="#1f2937"/><circle cx="446" cy="180" r="9" fill="#1f2937"/><circle cx="449" cy="177" r="3" fill="#ffffff"/><path d="M500 218 q-10 18 -30 14" stroke="#7c2d12" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${swirl([[190, 330], [240, 300], [296, 340], [340, 306], [230, 368], [310, 384], [370, 350], [396, 160], [380, 206], [424, 226], [150, 320], [350, 226]])}<path d="M352 268 Q392 296 428 266" stroke="#0f766e" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="398" cy="294" r="10" fill="#fbbf24"/>`;
const menu = [['Small, smooth', '1 hour', '$60'], ['Medium, curly', '2 hours', '$110'], ['Large, smooth', '1 h 45 min', '$100'], ['Large, curly', '3 hours', '$160']];
const grooming = page(`<rect width="1200" height="675" fill="#ccfbf1"/>${[0, 1, 2, 3, 4, 5].map(r => `<path d="M0 ${80 + r * 80} H600" stroke="#99f6e4" stroke-width="3"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6].map(c => `<path d="M${40 + c * 90} 0 V560" stroke="#99f6e4" stroke-width="3"/>`).join('')}<rect y="600" width="1200" height="75" fill="#0f766e"/>
  <path d="M74 500 V70 Q74 40 104 40 H380" stroke="#64748b" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M372 44 V250" stroke="#0f766e" stroke-width="6"/>
  ${dog}<rect x="50" y="490" width="500" height="26" rx="10" fill="#1f2937"/><path d="M120 516 L90 604 M480 516 L510 604 M104 562 H496" stroke="#64748b" stroke-width="12" stroke-linecap="round"/>
  <g transform="translate(508 372) rotate(-32)"><circle cx="0" cy="96" r="20" fill="none" stroke="#0f766e" stroke-width="9"/><circle cx="46" cy="96" r="20" fill="none" stroke="#0f766e" stroke-width="9"/><path d="M9 78 L38 -24 L30 40 Z M37 78 L8 -24 L16 40 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><circle cx="23" cy="44" r="5" fill="#334155"/></g>
  <rect x="622" y="36" width="536" height="536" rx="22" fill="#042f2e"/><rect x="634" y="48" width="512" height="512" rx="14" fill="none" stroke="#5eead4" stroke-width="2"/>${t(890, 104, 'Full groom price menu', 38, '#ffffff', 800, 'middle')}${t(890, 140, 'priced by size, coat and time', 23, '#99f6e4', 500, 'middle')}
  ${menu.map(([dogType, time, price], i) => { const y = 208 + i * 72; return `${t(664, y, dogType, 28, '#ffffff', 700)}${t(664, y + 27, time, 20, '#99f6e4', 500)}${t(1116, y + 8, price, 42, '#fde68a', 800, 'end')}<path d="M664 ${y + 42} H1116" stroke="#115e59" stroke-width="2"/>`; }).join('')}
  <rect x="664" y="484" width="452" height="58" rx="12" fill="#fde68a"/>${t(890, 521, 'Matted coat: + $12.52 per 15 min', 25, '#042f2e', 800, 'middle')}
  ${t(622, 644, 'Example: $22 an hour pay, 15% margin', 22, '#ffffff', 500)}`);

await mkdir('public/images/tools', {recursive: true});
for (const [name, svg] of Object.entries({'poshmark-fee-calculator':poshmark, 'mercari-fee-calculator':mercari, 'candle-pricing-calculator':candle, 'dog-grooming-pricing-calculator':grooming}))
  for (const width of [1200, 800, 400]) await sharp(Buffer.from(svg)).resize(width).webp({quality: 86}).toFile(`public/images/tools/${name}-20261223${width === 1200 ? '' : '-' + width}.webp`);
