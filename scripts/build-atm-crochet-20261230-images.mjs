// Illustrations for the December 30, 2026 calculators: ATM machine profit and crochet pricing.
// Each picture is drawn for its own topic; figures match the worked example on the page.
import {mkdir} from 'node:fs/promises';
import sharp from 'sharp';

const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const t = (x, y, s, size, fill, weight = 700, anchor = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const page = body => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="Inter, Arial, sans-serif">${body}</g></svg>`;
const each = (list, draw) => list.map(draw).join('');

// ---------- ATM: the machine opened up like a cutaway, with the owner's cash locked in the safe ----------
const note = (x, y) => `<rect x="${x}" y="${y}" width="112" height="15" rx="2" fill="#86efac" stroke="#15803d" stroke-width="2"/><rect x="${x + 46}" y="${y}" width="20" height="15" fill="#dcfce7"/>`;
const shelf = (y, fill, items) => `<rect x="0" y="${y + 74}" width="1200" height="10" fill="#93c5fd"/>${each(items, x => `<rect x="${x}" y="${y + 18}" width="34" height="56" rx="6" fill="${fill}"/><rect x="${x + 9}" y="${y + 4}" width="16" height="16" rx="3" fill="${fill}"/>`)}`;
const line = (y, label, amount, color, big) => `${t(660, y, label, big ? 32 : 28, '#1e293b', big ? 800 : 500)}${t(1120, y, amount, big ? 46 : 32, color, 800, 'end')}`;
const atm = page(`<rect width="1200" height="675" fill="#dbeafe"/><g opacity=".45">${shelf(34, '#60a5fa', [30, 76, 122, 480, 526, 572])}${shelf(150, '#fbbf24', [24, 70, 116, 490, 536])}${shelf(266, '#f87171', [30, 76, 122, 484, 530])}${shelf(382, '#34d399', [24, 70, 116, 490, 536])}</g>
  <rect y="596" width="1200" height="79" fill="#1e3a8a"/><ellipse cx="318" cy="604" rx="190" ry="15" fill="#0f172a" opacity=".45"/>
  <rect x="172" y="60" width="292" height="60" rx="12" fill="#1d4ed8"/>${t(318, 105, 'ATM', 44, '#ffffff', 800, 'middle')}
  <path d="M172 120 H464 V600 H172 Z" fill="#334155"/><path d="M196 138 H440 L426 282 H210 Z" fill="#475569"/><rect x="222" y="150" width="192" height="112" rx="8" fill="#0f172a"/>${t(318, 192, 'Fee $3.00', 27, '#fde68a', 700, 'middle')}<rect x="246" y="210" width="144" height="36" rx="18" fill="#22c55e"/>${t(318, 235, 'Accept', 22, '#052e16', 800, 'middle')}
  <g fill="#e2e8f0">${each([0, 1, 2, 3, 4, 5, 6, 7, 8], i => `<rect x="${228 + (i % 3) * 26}" y="${296 + Math.floor(i / 3) * 20}" width="21" height="15" rx="3"/>`)}</g><rect x="330" y="298" width="82" height="9" rx="4" fill="#0f172a"/><rect x="330" y="326" width="82" height="9" rx="4" fill="#0f172a"/><path d="M340 330 h62 v28 h-62 z" fill="#86efac" stroke="#15803d" stroke-width="2"/>
  <rect x="192" y="376" width="252" height="206" rx="10" fill="#0f172a" stroke="#94a3b8" stroke-width="7"/>${each([0, 1, 2, 3, 4, 5, 6], i => note(206, 550 - i * 17) + note(322, 550 - i * 17))}
  ${t(318, 420, '$3,000 inside', 28, '#ffffff', 800, 'middle')}
  <rect x="622" y="52" width="534" height="500" rx="22" fill="#ffffff"/>${t(660, 112, 'One month, 6 withdrawals a day', 29, '#1d4ed8', 700)}
  ${line(178, 'Fees and interchange', '$585', '#1e293b')}${line(230, 'Store’s share', '−$90', '#b91c1c')}${line(282, 'Internet, insurance, etc.', '−$105', '#b91c1c')}${line(334, 'Refill trips and cash cost', '−$47', '#b91c1c')}<path d="M660 360 H1120" stroke="#cbd5e1" stroke-width="3"/>${line(414, 'Profit', '$343', '#15803d', true)}
  <rect x="650" y="444" width="478" height="84" rx="14" fill="#fef3c7"/>${t(674, 480, 'Your own cash tied up: $3,720', 27, '#78350f', 800)}${t(674, 512, 'in the machine and on its way back', 22, '#78350f', 500)}
  ${t(622, 644, 'Example: $3 fee, $60 average withdrawal', 25, '#dbeafe', 600)}`);

// ---------- Crochet: a ribbed beanie still on the hook, with two price tags and their hourly pay ----------
const stitchRow = (y, x1, x2, fill, n) => each([...Array(n).keys()], i => { const w = (x2 - x1) / n, x = x1 + i * w; return `<path d="M${x + w / 2} ${y + 25} Q${x - 1} ${y + 15} ${x + 3} ${y} Q${x + w / 2} ${y + 3} ${x + w / 2} ${y + 25} Q${x + w / 2} ${y + 3} ${x + w - 3} ${y} Q${x + w + 1} ${y + 15} ${x + w / 2} ${y + 25} Z" fill="${fill}"/>`; });
const rows = [...Array(11).keys()].map(i => { const p = (i + 1) / 11, half = 172 * Math.sqrt(1 - (1 - p) ** 2.2); return stitchRow(176 + i * 23, 286 - half, 286 + half, i % 4 === 2 ? '#fbcfe8' : i % 4 === 3 ? '#f472b6' : '#db2777', Math.max(5, Math.round(half / 12))); }).join('');
const cap = 'M108 432 C108 262 178 166 286 166 C394 166 464 262 464 432 Z';
const arcs = each([[-46, 0], [-26, 0], [-6, 0], [14, 0], [34, 0]], ([d]) => `<path d="M${-74} ${d} Q0 ${d - 42} 74 ${d}" stroke="#9d174d" stroke-width="5" fill="none"/>`) + each([-40, -14, 12, 38], d => `<path d="M${d} -74 Q${d + 34} 0 ${d} 74" stroke="#f9a8d4" stroke-width="5" fill="none"/>`);
const tag = (y, price, pay, sub, fill, ink, accent) => `<g transform="translate(640 ${y})"><path d="M0 82 L56 0 H506 Q520 0 520 14 V150 Q520 164 506 164 H56 Z" fill="${fill}" stroke="${accent}" stroke-width="4"/><circle cx="58" cy="82" r="12" fill="${accent}"/>${t(92, 108, price, 74, ink, 800)}${t(494, 74, pay, 40, accent, 800, 'end')}${t(494, 114, sub, 24, ink, 600, 'end')}</g>`;
const crochet = page(`<rect width="1200" height="675" fill="#fdf2f8"/><path d="M0 560 H1200 V675 H0 Z" fill="#e7c9a5"/><path d="M0 560 H1200" stroke="#c9a57c" stroke-width="6"/>${each([590, 622, 652], y => `<path d="M0 ${y} H1200" stroke="#d8b78f" stroke-width="2"/>`)}
  <clipPath id="cap"><path d="${cap}"/></clipPath><circle cx="286" cy="138" r="46" fill="#fbcfe8"/>${each([...Array(26).keys()], i => { const a = i * 2 * Math.PI / 26; return `<path d="M${286 + 26 * Math.cos(a)} ${138 + 26 * Math.sin(a)} L${286 + 56 * Math.cos(a)} ${138 + 56 * Math.sin(a)}" stroke="${i % 2 ? '#f9a8d4' : '#fbcfe8'}" stroke-width="9" stroke-linecap="round"/>`; })}
  <path d="${cap}" fill="#9d174d"/><g clip-path="url(#cap)">${rows}</g>
  <rect x="92" y="420" width="388" height="84" rx="20" fill="#9d174d"/>${each([...Array(19).keys()], i => `<rect x="${103 + i * 19.6}" y="426" width="12" height="72" rx="6" fill="#f472b6"/>`)}
  <path d="M474 486 C540 500 520 560 470 566 C400 576 330 590 250 566" stroke="#db2777" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(178 548)"><circle r="78" fill="#db2777"/><clipPath id="ball"><circle r="78"/></clipPath><g clip-path="url(#ball)">${arcs}</g></g>
  <g transform="rotate(-24 460 470)"><rect x="452" y="336" width="15" height="250" rx="7.5" fill="#0d9488"/><rect x="449" y="440" width="21" height="56" rx="8" fill="#0f766e"/><path d="M452 350 Q450 322 462 320 Q474 320 472 334 L464 340" fill="#0d9488"/></g>
  ${t(640, 84, 'Same beanie, 2 hours of work.', 34, '#500724', 800)}${t(640, 132, 'What does each price pay you?', 31, '#9d174d', 600)}
  ${tag(164, '$30', '$8.66', 'an hour', '#ffffff', '#500724', '#b91c1c')}${tag(348, '$50', '$17.71', 'an hour', '#ffffff', '#500724', '#15803d')}
  ${t(640, 622, 'After $6.81 of materials, Etsy fees and overhead', 23, '#500724', 600)}`);

await mkdir('public/images/tools', {recursive: true});
for (const [name, svg] of Object.entries({'atm-machine-profit-calculator':atm, 'crochet-pricing-calculator':crochet}))
  for (const width of [1200, 800, 400]) await sharp(Buffer.from(svg)).resize(width).webp({quality: 86}).toFile(`public/images/tools/${name}-20261230${width === 1200 ? '' : '-' + width}.webp`);
