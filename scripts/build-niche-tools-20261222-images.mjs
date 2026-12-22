// Illustrations for the December 22, 2026 calculators and the cleaning P&L template preview.
// Each picture is drawn for its own topic; figures match the worked example on the page.
import {mkdir} from 'node:fs/promises';
import sharp from 'sharp';

const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const t = (x, y, s, size, fill, weight = 700, anchor = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const page = body => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="Inter, Arial, sans-serif">${body}</g></svg>`;

// ---------- Car detailing: four vehicles on a wet shop floor, each with a price tag ----------
const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0f172a"/><circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="#cbd5e1"/><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="#475569"/>`;
const vehicles = {
  sedan: c => `<path d="M8 66 Q10 48 34 46 L66 24 Q72 20 84 20 L132 20 Q142 20 150 27 L172 45 L206 50 Q220 53 220 68 L220 78 L8 78 Z" fill="${c}"/><path d="M52 45 L74 28 L98 28 L98 45 Z M106 28 L132 28 Q138 28 143 33 L156 45 L106 45 Z" fill="#dbeafe"/>${wheel(54, 78, 19)}${wheel(174, 78, 19)}`,
  suv: c => `<path d="M8 58 Q8 42 34 40 L58 12 Q63 6 74 6 L176 6 Q190 6 196 18 L208 40 Q222 42 222 58 L222 76 L8 76 Z" fill="${c}"/><path d="M48 39 L68 15 L98 15 L98 39 Z M106 15 L144 15 L144 39 L106 39 Z M152 15 L176 15 Q183 15 187 23 L194 39 L152 39 Z" fill="#dbeafe"/>${wheel(56, 77, 21)}${wheel(174, 77, 21)}`,
  truck: c => `<path d="M6 54 Q6 40 30 38 L48 10 Q52 4 62 4 L122 4 L126 36 L236 36 L236 74 L6 74 Z" fill="${c}"/><path d="M42 36 L58 12 L82 12 L82 36 Z M90 12 L115 12 L117 36 L90 36 Z" fill="#dbeafe"/><path d="M130 42 H232" stroke="#ffffff" stroke-opacity=".45" stroke-width="4"/>${wheel(54, 76, 22)}${wheel(188, 76, 22)}`,
  van: c => `<path d="M6 60 Q6 46 26 38 L60 8 Q66 2 78 2 L214 2 Q230 2 232 20 L236 76 L6 76 Z" fill="${c}"/><path d="M42 36 L68 12 L92 12 L92 36 Z M100 12 L146 12 L146 36 L100 36 Z M154 12 L210 12 Q218 12 219 22 L221 36 L154 36 Z" fill="#dbeafe"/>${wheel(54, 78, 20)}${wheel(190, 78, 20)}`,
};
const bubbles = [[1010, 40, 12], [1040, 62, 18], [1076, 38, 10], [1106, 66, 14], [1140, 44, 20]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1e3a8a" stroke="#93c5fd" stroke-width="3"/>`).join('');
const bay = (x, y, kind, color, name, hours, price) => `<ellipse cx="${x + 185}" cy="${y + 160}" rx="180" ry="13" fill="#1e3a8a" opacity=".14"/><g transform="translate(${x + 35} ${y + 20}) scale(1.28)">${vehicles[kind](color)}</g>
  <g transform="translate(${x + 352} ${y + 34})"><path d="M0 40 L30 0 H172 Q182 0 182 10 V80 Q182 90 172 90 H30 Z" fill="#ffffff" stroke="#1d4ed8" stroke-width="3"/><circle cx="26" cy="45" r="7" fill="#1d4ed8"/>${t(104, 60, price, 42, '#172554', 800, 'middle')}</g>${t(x + 40, y + 206, name, 25, '#172554')}${t(x + 532, y + 206, hours, 23, '#475569', 500, 'end')}`;
const detailing = page(`<rect width="1200" height="675" fill="#e0efff"/><rect y="0" width="1200" height="112" fill="#172554"/>${t(48, 70, 'Full detail: what to charge by vehicle size', 42, '#ffffff', 800)}
  ${bubbles}${bay(20, 128, 'sedan', '#dc2626', 'Sedan', '3 hours', '$215')}${bay(610, 128, 'suv', '#0f766e', 'Midsize SUV', '3.6 hours', '$235')}${bay(20, 372, 'truck', '#334155', 'Full-size SUV or small truck', '4.05 hours', '$255')}${bay(610, 372, 'van', '#7c3aed', '3-row SUV or minivan', '4.5 hours', '$270')}
  ${t(48, 645, 'Example: $25 an hour labor, 20-mile trip, 30% margin', 23, '#334155', 500)}`);

// ---------- Vending: a stocked machine and what happens to $600 ----------
const packs = ['#f97316', '#facc15', '#22c55e', '#3b82f6', '#ec4899', '#a855f7'];
const snack = (x, y, c) => `<path d="M${x} ${y + 4} l5 -5 5 5 5 -5 5 5 5 -5 5 5 5 -5 5 5 V${y + 56} l-5 5 -5 -5 -5 5 -5 -5 -5 5 -5 -5 -5 5 -5 -5 Z" fill="${c}"/><rect x="${x + 7}" y="${y + 20}" width="26" height="16" rx="4" fill="#ffffff" opacity=".85"/>`;
const can = (x, y, c) => `<rect x="${x + 4}" y="${y + 6}" width="32" height="52" rx="6" fill="${c}"/><rect x="${x + 7}" y="${y + 2}" width="26" height="6" rx="3" fill="#cbd5e1"/><path d="M${x + 4} ${y + 40} L${x + 36} ${y + 22} V${y + 32} L${x + 4} ${y + 50} Z" fill="#ffffff" opacity=".75"/>`;
const shelves = [0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => (r < 2 ? snack : can)(104 + c * 54, 122 + r * 92, packs[(r * 2 + c) % 6])).join('') + `<rect x="94" y="${186 + r * 92}" width="284" height="8" fill="#94a3b8"/>`).join('');
const money = [['Snacks and drinks', '$300.00', 300, '#fb923c'], ['Location, 10%', '$60.00', 60, '#fdba74'], ['Card fees and reader', '$34.98', 34.98, '#fdba74'], ['Driving', '$30.40', 30.4, '#fdba74'], ['Repairs and expired stock', '$24.00', 24, '#fdba74']];
const vending = page(`<rect width="1200" height="675" fill="#fff7ed"/><rect y="600" width="1200" height="75" fill="#fed7aa"/>
  <rect x="60" y="48" width="460" height="566" rx="20" fill="#c2410c"/><rect x="84" y="98" width="304" height="400" rx="10" fill="#1e293b"/><rect x="92" y="106" width="288" height="384" rx="6" fill="#f1f5f9"/>${shelves}
  ${t(236, 84, 'SNACKS & DRINKS', 24, '#ffffff', 800, 'middle')}<rect x="410" y="120" width="88" height="54" rx="8" fill="#0f172a"/>${t(454, 156, '$2.00', 25, '#4ade80', 700, 'middle')}<rect x="410" y="192" width="88" height="112" rx="8" fill="#7c2d12"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle cx="${430 + (i % 3) * 24}" cy="${214 + Math.floor(i / 3) * 34}" r="9" fill="#fed7aa"/>`).join('')}<rect x="414" y="322" width="80" height="64" rx="8" fill="#0f172a"/><path d="M440 366 a14 14 0 0 1 0 -24 M450 371 a24 24 0 0 1 0 -34 M460 376 a34 34 0 0 1 0 -44" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" transform="rotate(180 452 354)"/><rect x="104" y="520" width="264" height="62" rx="8" fill="#431407"/>${t(236, 560, 'PUSH', 21, '#fdba74', 700, 'middle')}
  ${t(570, 92, 'Where $600 of monthly', 40, '#431407', 800)}${t(570, 140, 'vending sales goes', 40, '#431407', 800)}
  ${money.map(([l, a, v, c], i) => { const y = 176 + i * 62; return `${t(570, y + 22, l, 24, '#431407', 600)}${t(1140, y + 22, a, 25, '#431407', 700, 'end')}<rect x="570" y="${y + 32}" width="570" height="11" rx="5" fill="#ffedd5"/><rect x="570" y="${y + 32}" width="${Math.max(14, 570 * v / 600)}" height="11" rx="5" fill="${c}"/>`; }).join('')}
  <rect x="570" y="492" width="570" height="92" rx="14" fill="#166534"/>${t(598, 549, 'You keep', 30, '#ffffff')}${t(1112, 553, '$150.62', 44, '#ffffff', 800, 'end')}${t(570, 645, 'Example: 10 items a day at $2, before pay for your time', 22, '#431407', 500)}`);

// ---------- Cake: a three-tier cake with servings called out ----------
const drip = (x, w, y) => { const n = Math.round(w / 34); let d = `M${x} ${y} H${x + w} V${y + 18}`; for (let i = n; i > 0; i--) { const cx = x + (i - 0.5) * w / n; const depth = [26, 44, 32, 52][i % 4]; d += ` Q${cx + w / n / 2} ${y + depth} ${cx} ${y + depth} Q${cx - w / n / 2} ${y + depth} ${cx - w / n / 2} ${y + 16}`; } return `<path d="${d} Z" fill="#be185d"/>`; };
const tier = (cx, y, w, h, fill) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}"/>${drip(cx - w / 2, w, y)}${Array.from({length: Math.round(w / 26)}, (_, i) => `<circle cx="${cx - w / 2 + 13 + i * (w - 26) / (Math.round(w / 26) - 1)}" cy="${y + h}" r="11" fill="#fff1f7" stroke="#fbcfe8" stroke-width="2"/>`).join('')}`;
const flower = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-15" rx="10" ry="15" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="8" fill="#fde047"/></g>`;
const callout = (y, x1, size, serves) => `<path d="M${x1} ${y} H640" stroke="#be185d" stroke-width="3" stroke-dasharray="7 7"/><circle cx="${x1}" cy="${y}" r="7" fill="#be185d"/>${t(656, y - 6, size, 30, '#4a0d2a', 800)}${t(656, y + 27, serves, 24, '#831843', 500)}`;
const cake = page(`<rect width="1200" height="675" fill="#fdf2f8"/><circle cx="310" cy="330" r="290" fill="#fce7f3"/>
  <ellipse cx="310" cy="600" rx="250" ry="24" fill="#d1d5db"/><ellipse cx="310" cy="592" rx="250" ry="22" fill="#ffffff" stroke="#e5e7eb" stroke-width="2"/>
  ${tier(310, 422, 380, 160, '#fff7fb')}${tier(310, 270, 290, 150, '#fbcfe8')}${tier(310, 130, 200, 138, '#fff7fb')}
  ${flower(310, 104, 1.5, '#f472b6')}${flower(268, 116, 1.05, '#ffffff')}${flower(352, 116, 1.05, '#fda4af')}${flower(420, 268, 1.1, '#f472b6')}${flower(448, 288, .8, '#ffffff')}${flower(158, 420, 1.1, '#fda4af')}${flower(132, 440, .8, '#f472b6')}
  ${t(620, 84, 'How much to charge', 44, '#4a0d2a', 800)}${t(620, 134, 'for a tiered cake', 44, '#4a0d2a', 800)}
  ${callout(212, 420, '6 inch tier', '12 wedding slices')}${callout(346, 465, '8 inch tier', '24 wedding slices')}${callout(500, 510, '10 inch tier', '38 wedding slices')}
  <rect x="905" y="180" width="250" height="372" rx="20" fill="#be185d"/>${t(1030, 240, '74 servings', 29, '#ffffff', 700, 'middle')}${t(1030, 338, '$560', 76, '#ffffff', 800, 'middle')}${t(1030, 384, '$7.57 a serving', 26, '#fce7f3', 600, 'middle')}<path d="M935 418 H1125" stroke="#f9a8d4" stroke-width="2"/>${t(1030, 460, '13.5 hours of work', 24, '#ffffff', 600, 'middle')}${t(1030, 496, '30 delivery miles', 24, '#ffffff', 600, 'middle')}
  ${t(620, 640, 'Example: $20 an hour, 20% margin', 22, '#831843', 500)}`);

// ---------- Cleaning P&L: the spreadsheet itself, with spray bottle and cloth ----------
const lines = [['Net sales', '13,500', '14,080', '167,070', '100%', 'b'], ['Cleaner wages', '5,500', '5,700', '68,400', '40.9%'], ['Payroll taxes and subs', '895', '963', '9,159', '5.5%'], ['Supplies', '480', '500', '5,910', '3.5%'], ['Mileage and fuel', '560', '580', '6,960', '4.2%'], ['Gross profit', '6,065', '6,337', '76,641', '45.9%', 'g'], ['Overhead', '2,295', '1,750', '20,680', '12.4%'], ['Net profit', '3,770', '4,587', '55,961', '33.5%', 'p']];
const cols = [600, 710, 850, 970];
const sheet = lines.map(([l, a, b, y, p, k], i) => { const top = 212 + i * 44; const fill = k === 'p' ? '#0f766e' : k === 'g' ? '#99f6e4' : k === 'b' ? '#ccfbf1' : i % 2 ? '#ffffff' : '#f8fafc'; const ink = k === 'p' ? '#ffffff' : '#134e4a'; const w = k ? 800 : 500; return `<rect x="232" y="${top}" width="760" height="44" fill="${fill}"/>${t(250, top + 30, l, 23, ink, w)}${[a, b, y, p].map((v, c) => t(cols[c], top + 30, v, 23, ink, w, 'end')).join('')}<path d="M232 ${top + 44} H992" stroke="#e2e8f0"/>`; }).join('');
const pnl = page(`<rect width="1200" height="675" fill="#ecfdf5"/><rect y="590" width="1200" height="85" fill="#a7f3d0"/>
  ${t(232, 84, 'Cleaning business P&L, filled in for you', 40, '#134e4a', 800)}
  <rect x="222" y="114" width="780" height="466" rx="12" fill="#ffffff" stroke="#0f766e" stroke-width="3"/><rect x="232" y="124" width="760" height="40" fill="#15803d"/>${t(250, 152, 'cleaning-business-profit-and-loss-template.xlsx', 20, '#ffffff', 600)}
  <rect x="232" y="164" width="760" height="48" fill="#0f766e"/>${t(250, 196, 'Line', 21, '#ffffff')}${['Mar', 'Apr', 'Year', '% of sales'].map((h, i) => t(cols[i] + (i === 3 ? 12 : 0), 196, h, 21, '#ffffff', 700, 'end')).join('')}${sheet}
  <g transform="translate(52 300)"><path d="M34 96 Q8 118 8 158 V292 Q8 312 28 312 H106 Q126 312 126 292 V158 Q126 118 100 96 Z" fill="#38bdf8"/><rect x="20" y="180" width="94" height="86" rx="8" fill="#ffffff"/><path d="M42 224 l16 16 34 -36" stroke="#0f766e" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="44" y="66" width="46" height="32" fill="#0284c7"/><path d="M22 20 H104 Q122 20 122 38 V66 H46 V50 H22 Z" fill="#f97316"/><path d="M46 66 Q42 92 26 98" stroke="#f97316" stroke-width="10" fill="none" stroke-linecap="round"/>${[[2, 14], [-14, 30], [-6, 48], [-26, 14], [-30, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#38bdf8"/>`).join('')}</g>
  <g transform="translate(1024 470)"><path d="M0 40 Q30 8 72 26 Q112 4 140 44 L150 130 Q80 158 -6 132 Z" fill="#fbbf24"/><path d="M12 56 Q60 36 126 60 M6 90 Q66 70 136 94" stroke="#d97706" stroke-width="4" fill="none"/></g>
  ${t(232, 640, 'Example figures from the free Excel download, in US dollars', 22, '#134e4a', 500)}`);

await mkdir('public/images/tools', {recursive: true});
const save = async (svg, base, sizes) => { for (const w of sizes) await sharp(Buffer.from(svg)).resize(w).webp({quality: 86}).toFile(`public/images/${base}${w === 1200 ? '' : '-' + w}.webp`); };
await save(detailing, 'tools/car-detailing-price-calculator-20261222', [1200, 800, 400]);
await save(vending, 'tools/vending-machine-profit-calculator-20261222', [1200, 800, 400]);
await save(cake, 'tools/cake-pricing-calculator-20261222', [1200, 800, 400]);
await save(pnl, 'resources/cleaning-business-profit-and-loss-template-preview', [1200, 800]);
