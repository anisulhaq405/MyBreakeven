// Illustrations for the December 27, 2026 calculators: fixed cost and proration.
// Each picture is drawn for its own topic; figures match the worked example on the page.
import {mkdir} from 'node:fs/promises';
import sharp from 'sharp';

const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const t = (x, y, s, size, fill, weight = 700, anchor = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const page = body => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="Inter, Arial, sans-serif">${body}</g></svg>`;
const each = (list, draw) => list.map(draw).join('');

// ---------- Fixed cost: a closed coffee roastery at night, the bills still pinned to the wall ----------
const bag = (x, y) => `<path d="M${x} ${y} h52 l6 78 h-64 z" fill="#b45309"/><path d="M${x} ${y} h52 v-12 h-52 z" fill="#92400e"/><rect x="${x + 8}" y="${y + 26}" width="36" height="28" rx="4" fill="#fef3c7"/><ellipse cx="${x + 26}" cy="${y + 40}" rx="8" ry="11" fill="#78350f"/>`;
const bill = (x, y, tilt, name, amount, color) => `<g transform="translate(${x} ${y}) rotate(${tilt})"><rect x="5" y="7" width="172" height="190" fill="#042f2e" opacity=".35"/><rect width="172" height="190" fill="#fffdf5"/><rect width="172" height="12" fill="${color}"/>${each([112, 130, 148], (ly, i) => `<rect x="18" y="${ly + 14}" width="${[136, 110, 124][i]}" height="6" rx="3" fill="#d6d3d1"/>`)}${t(86, 54, name, 24, '#44403c', 600, 'middle')}${t(86, 100, amount, 38, '#134e4a', 800, 'middle')}<circle cx="86" cy="4" r="10" fill="#ef4444"/><circle cx="83" cy="1" r="3" fill="#fecaca"/></g>`;
const fixedCost = page(`<rect width="1200" height="675" fill="#134e4a"/><rect y="560" width="1200" height="115" fill="#0b3533"/>${each([...Array(9).keys()], i => `<path d="M${i * 150} 0 V560" stroke="#115e59" stroke-width="3"/>`)}
  ${t(48, 74, 'Sold nothing today?', 46, '#ffffff', 800)}${t(48, 122, 'These bills still come.', 34, '#99f6e4', 600)}
  ${bill(54, 164, -3, 'Rent', '$2,200', '#0d9488')}${bill(252, 172, 2, 'Salaries', '$3,000', '#2563eb')}${bill(450, 162, -2, 'Other bills', '$700', '#d97706')}
  <rect x="40" y="478" width="610" height="16" rx="4" fill="#78350f"/>${each([64, 146, 228, 310, 392, 474, 556], x => bag(x, 400))}<rect x="40" y="494" width="610" height="66" fill="#5b2a0a"/>
  <rect x="720" y="54" width="430" height="506" rx="10" fill="#7c2d12"/><rect x="744" y="78" width="382" height="482" fill="#0f172a"/><path d="M744 78 L1126 78 L744 420 Z" fill="#1e293b"/><circle cx="1070" cy="132" r="26" fill="#fef9c3"/><circle cx="1082" cy="124" r="24" fill="#1a2335"/><circle cx="1104" cy="330" r="11" fill="#fbbf24"/>
  <path d="M935 96 L842 186 M935 96 L1028 186" stroke="#e7e5e4" stroke-width="5"/><circle cx="935" cy="94" r="9" fill="#e7e5e4"/><rect x="800" y="184" width="270" height="104" rx="14" fill="#fef2f2" stroke="#b91c1c" stroke-width="8"/>${t(935, 256, 'CLOSED', 56, '#b91c1c', 800, 'middle')}
  <rect x="764" y="348" width="342" height="190" rx="16" fill="#f0fdfa"/>${t(935, 390, 'Fixed cost per month', 26, '#134e4a', 600, 'middle')}${t(935, 460, '$5,900', 68, '#0f766e', 800, 'middle')}${t(935, 512, '÷ 1,000 bags = $5.90 a bag', 24, '#134e4a', 700, 'middle')}
  ${t(48, 630, '500 bags: $11.80 each', 29, '#fde68a', 700)}${t(432, 630, '1,000 bags: $5.90', 29, '#ffffff', 700)}${t(1150, 630, '2,000 bags: $2.95', 29, '#5eead4', 700, 'end')}`);

// ---------- Proration: one month's bill as a paper strip of 31 days, cut after day 11 ----------
const cell = 32;
const strip = (from, to, x, fill, ink, edge) => `<g>${each([...Array(to - from + 1).keys()], i => `<rect x="${x + i * cell}" y="250" width="${cell}" height="118" fill="${fill}" stroke="${edge}" stroke-width="2"/>${t(x + i * cell + cell / 2, 318, from + i, 19, ink, 700, 'middle')}`)}</g>`;
const left = 60, right = left + 11 * cell + 56;
const mid = (left + 11 * cell + right) / 2;
const prorationImage = page(`<rect width="1200" height="675" fill="#f5f3ff"/><path d="M0 470 Q300 420 600 480 T1200 450 V675 H0 Z" fill="#ede9fe"/>
  ${t(60, 92, 'Pay only for the days you use', 50, '#3b0764', 800)}${t(60, 142, 'January bill: $93 for 31 days. Service starts January 12.', 29, '#5b21b6', 500)}
  <g transform="rotate(-2 ${left + 176} 310)">${strip(1, 11, left, '#e5e7eb', '#6b7280', '#cbd5e1')}</g>${strip(12, 31, right, '#7c3aed', '#ffffff', '#a78bfa')}
  <path d="M${mid} 196 V424" stroke="#3b0764" stroke-width="3" stroke-dasharray="8 8"/>
  <g transform="translate(${mid} 420)"><path d="M-5 0 L10 -150 L20 -146 L8 4 Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/><path d="M5 0 L-10 -150 L-20 -146 L-8 4 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><circle r="7" fill="#334155"/><ellipse cx="-27" cy="42" rx="19" ry="28" transform="rotate(28 -27 42)" fill="none" stroke="#ea580c" stroke-width="12"/><ellipse cx="27" cy="42" rx="19" ry="28" transform="rotate(-28 27 42)" fill="none" stroke="#ea580c" stroke-width="12"/></g>
  <path d="M${left} 394 v16 H${left + 11 * cell - 24} v-16" stroke="#9ca3af" stroke-width="4" fill="none"/><path d="M${right + 28} 386 v24 H${right + 20 * cell} v-24" stroke="#7c3aed" stroke-width="4" fill="none"/>
  ${t(left + 164, 462, '11 days not used', 28, '#6b7280', 600, 'middle')}${t(left + 164, 530, '$33', 62, '#6b7280', 800, 'middle')}
  <rect x="${right + 130}" y="432" width="390" height="128" rx="20" fill="#3b0764"/>${t(right + 325, 474, '20 days used', 28, '#ddd6fe', 600, 'middle')}${t(right + 325, 542, 'Pay $60', 62, '#ffffff', 800, 'middle')}
  ${t(600, 632, '$93 ÷ 31 days = $3 a day, then $3 × 20 days = $60', 31, '#3b0764', 700, 'middle')}`);

await mkdir('public/images/tools', {recursive: true});
for (const [name, svg] of Object.entries({'fixed-cost-calculator':fixedCost, 'proration-calculator':prorationImage}))
  for (const width of [1200, 800, 400]) await sharp(Buffer.from(svg)).resize(width).webp({quality: 86}).toFile(`public/images/tools/${name}-20261227${width === 1200 ? '' : '-' + width}.webp`);
