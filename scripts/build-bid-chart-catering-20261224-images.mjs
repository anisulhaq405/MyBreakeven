// Illustrations for the December 24, 2026 calculators: janitorial bid, break-even chart maker and food truck catering.
// Each picture is drawn for its own topic; figures match the worked example on the page.
import {mkdir} from 'node:fs/promises';
import sharp from 'sharp';

const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const t = (x, y, s, size, fill, weight = 700, anchor = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const page = body => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="Inter, Arial, sans-serif">${body}</g></svg>`;
const each = (list, draw) => list.map(draw).join('');

// ---------- Janitorial: a floor plan seen from above, each area marked with its cleaning time ----------
const desk = (x, y) => `<rect x="${x}" y="${y}" width="64" height="30" rx="4" fill="#cbd5e1"/><rect x="${x + 22}" y="${y + 5}" width="20" height="7" fill="#475569"/><circle cx="${x + 32}" cy="${y + 44}" r="10" fill="#94a3b8"/>`;
const tag = (x, y, name, hours) => `<rect x="${x}" y="${y}" width="178" height="68" rx="10" fill="#172554"/>${t(x + 89, y + 28, name, 20, '#bfdbfe', 600, 'middle')}${t(x + 89, y + 57, hours, 26, '#ffffff', 800, 'middle')}`;
const toilet = (x, y) => `<rect x="${x}" y="${y}" width="24" height="9" rx="2" fill="#94a3b8"/><ellipse cx="${x + 12}" cy="${y + 23}" rx="11" ry="14" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>`;
const janitorial = page(`<rect width="1200" height="675" fill="#dbeafe"/><rect x="36" y="36" width="720" height="560" fill="#ffffff" stroke="#172554" stroke-width="10"/>
  <rect x="41" y="41" width="710" height="300" fill="#eff6ff"/><rect x="41" y="341" width="710" height="86" fill="#fef3c7"/><rect x="41" y="427" width="350" height="164" fill="#dcfce7"/><rect x="391" y="427" width="360" height="164" fill="#e0f2fe"/>
  <path d="M41 341 H330 M410 341 H751 M41 427 H170 M240 427 H520 M590 427 H751 M391 427 V591" stroke="#172554" stroke-width="7"/>
  ${each([0, 1, 2, 3, 4, 5, 6], i => each([0, 1, 2], j => i > 1 && i < 5 && j === 1 ? '' : desk(70 + i * 96, 66 + j * 92)))}
  <rect x="66" y="556" width="110" height="28" rx="4" fill="#94a3b8"/><rect x="186" y="556" width="34" height="28" rx="4" fill="#64748b"/><circle cx="338" cy="548" r="30" fill="#86efac"/>${each([[338, 506], [298, 548]], ([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#4ade80"/>`)}
  ${each([0, 1, 2, 3, 4], i => toilet(612 + i * 27, 548))}${each([0, 1, 2, 3], i => `<circle cx="${420 + i * 36}" cy="568" r="13" fill="#ffffff" stroke="#38bdf8" stroke-width="4"/>`)}
  <path d="M520 384 q40 -18 80 0 t80 0" stroke="#7dd3fc" stroke-width="26" fill="none" stroke-linecap="round" opacity=".7"/><path d="M688 384 L724 352" stroke="#b45309" stroke-width="8" stroke-linecap="round"/><rect x="668" y="372" width="26" height="26" rx="5" transform="rotate(-42 681 385)" fill="#2563eb"/>
  ${tag(307, 160, 'Offices', '4.57 hours')}${tag(196, 350, 'Halls and lobby', '0.60 hours')}${tag(112, 462, 'Kitchen', '0.67 hours')}${tag(482, 462, '16 fixtures', '0.80 hours')}
  ${t(36, 648, '20,000 sq ft office, 2 cleaners, 3 visits a week', 25, '#172554', 700)}
  ${t(800, 92, 'Count the hours', 42, '#172554', 800)}${t(800, 140, 'before you bid', 42, '#1d4ed8', 800)}
  ${each([['Time per visit', '6.97 h'], ['Hours a month', '90.6'], ['Your cost', '$2,679'], ['Profit, 15%', '$476']], ([label, value], i) => `${t(800, 212 + i * 62, label, 25, '#334155', 500)}${t(1160, 212 + i * 62, value, 30, '#172554', 800, 'end')}<path d="M800 ${230 + i * 62} H1160" stroke="#93c5fd" stroke-width="2"/>`)}
  <rect x="800" y="452" width="360" height="144" rx="18" fill="#1d4ed8"/>${t(980, 496, 'Bid per month', 25, '#dbeafe', 600, 'middle')}${t(980, 566, '$3,155', 66, '#ffffff', 800, 'middle')}${t(980, 648, '$0.16 per sq ft', 25, '#172554', 700, 'middle')}`);

// ---------- Chart maker: the chart itself on graph paper with a ruler, a pencil and the T-shirt ----------
const gx = units => 150 + units * 1.6, gy = money => 560 - money * 0.045;
const chart = page(`<rect width="1200" height="675" fill="#fdfcf7"/>${each([...Array(41).keys()], i => `<path d="M${i * 30} 0 V675" stroke="#d6e6f2" stroke-width="${i % 5 ? 1 : 2}"/>`)}${each([...Array(23).keys()], i => `<path d="M0 ${i * 30} H1200" stroke="#d6e6f2" stroke-width="${i % 5 ? 1 : 2}"/>`)}
  <path d="M${gx(0)} ${gy(0)} L${gx(0)} ${gy(3000)} L${gx(200)} ${gy(4800)} Z" fill="#f8c9c4" opacity=".75"/><path d="M${gx(200)} ${gy(4800)} L${gx(400)} ${gy(9600)} L${gx(400)} ${gy(6600)} Z" fill="#bfe6cc" opacity=".85"/>
  <path d="M${gx(0)} 96 V${gy(0)} H824" stroke="#1f2f43" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M${gx(0)} ${gy(3000)} L${gx(400)} ${gy(6600)}" stroke="#c2410c" stroke-width="8" stroke-linecap="round"/><path d="M${gx(0)} ${gy(0)} L${gx(400)} ${gy(9600)}" stroke="#2a78d6" stroke-width="8" stroke-linecap="round"/>
  <path d="M${gx(200)} ${gy(4800)} V${gy(0)} M${gx(200)} ${gy(4800)} H${gx(0)}" stroke="#1f2f43" stroke-width="3" stroke-dasharray="6 8"/><circle cx="${gx(200)}" cy="${gy(4800)}" r="15" fill="#1f2f43" stroke="#ffffff" stroke-width="5"/>
  ${each([0, 100, 200, 300, 400], u => t(gx(u), 598, u, 24, u === 200 ? '#1f2f43' : '#526274', u === 200 ? 800 : 500, 'middle'))}${t(470, 640, 'T-shirts sold in a month', 25, '#1f2f43', 600, 'middle')}
  ${each([[3000, '$3,000'], [4800, '$4,800'], [9600, '$9,600']], ([m, s]) => t(136, gy(m) + 8, s, 23, '#526274', 600, 'end'))}
  ${t(182, 480, 'Loss', 30, '#9f2f25', 800)}${t(690, 246, 'Profit', 30, '#166534', 800)}${t(806, 122, 'Sales', 28, '#1c5cab', 800)}${t(806, 272, 'Total cost', 28, '#c2410c', 800)}
  <g transform="translate(500 386)"><rect x="0" y="0" width="270" height="78" rx="12" fill="#1f2f43"/>${t(135, 33, 'Break-even', 23, '#cbd9ea', 600, 'middle')}${t(135, 64, '200 shirts, $4,800', 26, '#ffffff', 800, 'middle')}<path d="M0 12 L-22 4 L10 30 Z" fill="#1f2f43"/></g>
  <g transform="translate(884 340)"><path d="M78 0 Q116 30 154 0 L232 34 L210 96 L176 82 V232 H56 V82 L22 96 L0 34 Z" fill="#2a78d6"/><path d="M78 0 Q116 30 154 0 Q116 52 78 0 Z" fill="#1c5cab"/>${t(116, 138, 'Price $24', 24, '#ffffff', 800, 'middle')}${t(116, 174, 'Cost $9', 24, '#dbeafe', 700, 'middle')}</g>
  ${t(1000, 622, 'Each shirt adds $15', 27, '#1f2f43', 800, 'middle')}
  <g transform="translate(985 60) rotate(28)"><rect width="190" height="28" fill="#fbbf24"/><rect y="9" width="190" height="10" fill="#f59e0b"/><rect x="190" width="22" height="28" fill="#cbd5e1"/><rect x="212" width="24" height="28" rx="6" fill="#f9a8d4"/><path d="M0 0 L-44 14 L0 28 Z" fill="#fde9c8"/><path d="M-28 9 L-44 14 L-28 19 Z" fill="#1f2f43"/></g>
  ${t(182, 62, 'Where do the lines cross?', 42, '#14304f', 800)}`);

// ---------- Food truck catering: an evening party with string lights; the menu board shows price per guest ----------
const bulb = (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="#fde68a" opacity=".25"/><circle cx="${x}" cy="${y}" r="8" fill="#fde68a"/>`;
const guest = (x, h, shirt, skin, hair) => `<path d="M${x - 26} 620 V${600 - h} Q${x - 26} ${570 - h} ${x} ${570 - h} Q${x + 26} ${570 - h} ${x + 26} ${600 - h} V620 Z" fill="${shirt}"/><circle cx="${x}" cy="${546 - h}" r="22" fill="${skin}"/><path d="M${x - 23} ${546 - h} a23 23 0 0 1 46 0 q-23 -14 -46 0" fill="${hair}"/>`;
const wheel = x => `<circle cx="${x}" cy="566" r="42" fill="#1c1917"/><circle cx="${x}" cy="566" r="19" fill="#d6d3d1"/>`;
const catering = page(`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#1e1b4b"/><stop offset="1" stop-color="#9a3412"/></linearGradient></defs><rect width="1200" height="675" fill="url(#sky)"/><rect y="604" width="1200" height="71" fill="#292524"/>
  <path d="M0 40 Q180 130 360 44 T740 40" stroke="#78716c" stroke-width="3" fill="none"/>${each([[60, 67], [130, 84], [200, 87], [270, 74], [340, 52], [430, 24], [520, 13], [610, 13], [690, 26]], ([x, y]) => bulb(x, y + 6))}
  <path d="M70 180 H500 Q520 180 520 200 V566 H50 V200 Q50 180 70 180 Z" fill="#f59e0b"/><path d="M520 290 H584 Q604 290 612 308 L644 400 Q650 414 650 430 V566 H520 Z" fill="#d97706"/><path d="M540 312 H582 L610 398 H540 Z" fill="#bae6fd"/><rect x="50" y="500" width="600" height="22" fill="#7c2d12"/><circle cx="636" cy="470" r="12" fill="#fef3c7"/>${wheel(150)}${wheel(570)}
  <rect x="96" y="258" width="360" height="146" fill="#431407"/><rect x="96" y="258" width="360" height="146" fill="#fde68a" opacity=".22"/>${each([...Array(9).keys()], i => `<path d="M${84 + i * 43} 214 h43 l0 40 q-21 22 -43 0 z" fill="${i % 2 ? '#ffffff' : '#dc2626'}"/>`)}<rect x="84" y="400" width="384" height="16" rx="5" fill="#fef3c7"/>
  <circle cx="200" cy="316" r="24" fill="#c68642"/><path d="M174 306 q-6 -34 26 -34 q32 0 26 34 z" fill="#ffffff"/><path d="M162 400 V364 Q164 342 200 342 Q236 342 238 364 V400 Z" fill="#ffffff"/><circle cx="352" cy="318" r="23" fill="#f1c9a5"/><path d="M328 312 a24 24 0 0 1 48 0 z" fill="#dc2626"/><path d="M314 400 V366 Q318 344 352 344 Q386 344 390 366 V400 Z" fill="#dc2626"/>
  ${each([256, 284, 422], x => `<path d="M${x - 15} 400 q15 -28 30 0 z" fill="#fbbf24"/><path d="M${x - 11} 392 q11 -12 22 0" stroke="#16a34a" stroke-width="5" fill="none"/>`)}
  ${t(285, 474, 'PARTY OF 100', 40, '#431407', 800, 'middle')}${guest(286, 20, '#0ea5e9', '#8d5524', '#1c1917')}${guest(360, 0, '#a21caf', '#f1c9a5', '#78350f')}${guest(432, 26, '#16a34a', '#c68642', '#1c1917')}${guest(506, 6, '#f8fafc', '#e0ac69', '#44403c')}
  <rect x="712" y="70" width="440" height="500" rx="16" fill="#1c1917" stroke="#b45309" stroke-width="12"/><path d="M770 576 L742 640 M1094 576 L1122 640" stroke="#b45309" stroke-width="12" stroke-linecap="round"/>
  ${t(932, 130, 'Price per guest', 40, '#fef3c7', 800, 'middle')}${each([['25 guests', '$45.00'], ['50 guests', '$28.50'], ['100 guests', '$20.25'], ['200 guests', '$16.38']], ([g, p], i) => `${i === 2 ? `<rect x="736" y="${276 + 28}" width="392" height="62" rx="8" fill="#b45309"/>` : ''}${t(756, 206 + i * 70, g, 30, '#ffffff', 600)}${t(1108, 206 + i * 70, p, 35, '#fde68a', 800, 'end')}`)}
  <path d="M756 450 H1108" stroke="#78716c" stroke-width="2" stroke-dasharray="6 6"/>${t(932, 494, 'Quote for 100 guests', 25, '#d6d3d1', 600, 'middle')}${t(932, 546, '$2,025', 50, '#ffffff', 800, 'middle')}
  ${t(36, 654, 'Example: crew of 3, $7.50 of food per guest, 25% margin', 25, '#fef3c7', 600)}`);

await mkdir('public/images/tools', {recursive: true});
for (const [name, svg] of Object.entries({'janitorial-bid-calculator':janitorial, 'break-even-chart-maker':chart, 'food-truck-catering-price-calculator':catering}))
  for (const width of [1200, 800, 400]) await sharp(Buffer.from(svg)).resize(width).webp({quality: 86}).toFile(`public/images/tools/${name}-20261224${width === 1200 ? '' : '-' + width}.webp`);
