// Covers for the 2026-12-31 pages. Each is its own scene: a bakery counter, a cash pipe and a plowed driveway.
import sharp from 'sharp';
const t = (x, y, value, size, fill, weight = 400, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${value}</text>`;
const mid = 'text-anchor="middle"', end = 'text-anchor="end"';

// 1. Bakery counter with four cakes and price tags
const tier = (cx, y, w, h, c, drip) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}"/><ellipse cx="${cx}" cy="${y + 4}" rx="${w / 2}" ry="12" fill="${drip}"/>${[...Array(Math.floor(w / 26))].map((_, i) => `<rect x="${cx - w / 2 + 6 + i * 26}" y="${y + 4}" width="14" height="${20 + (i % 3) * 9}" rx="7" fill="${drip}"/>`).join('')}`;
const tag = (cx, a, b) => `<rect x="${cx - 100}" y="500" width="200" height="94" rx="10" fill="#fff8ee" stroke="#c2577a" stroke-width="3"/>${t(cx, 535, a, 24, '#5b2338', 400, mid)}${t(cx, 577, b, 30, '#b03060', 700, mid)}`;
const plate = (cx, w) => `<ellipse cx="${cx}" cy="455" rx="${w}" ry="13" fill="#ffffff"/>`;
const cakeScene = `<rect width="1200" height="675" fill="#f9dfe3"/>${[...Array(12)].map((_, i) => `<path d="M${i * 100} 0 h100 v58 a50 40 0 0 1 -100 0 z" fill="${i % 2 ? '#ffffff' : '#c2577a'}"/>`).join('')}
${t(60, 178, 'Custom cake prices', 58, '#5b2338', 700)}${t(1140, 176, 'starting prices, 3 US bakeries', 25, '#5b2338', 400, end)}<rect y="460" width="1200" height="215" fill="#8a4b38"/><rect y="460" width="1200" height="14" fill="#a9634c"/>
${plate(165, 85)}${tier(165, 365, 110, 88, '#fff3d6', '#e889a5')}<circle cx="165" cy="355" r="11" fill="#c1121f"/>
${plate(440, 100)}${tier(440, 355, 150, 98, '#6b3a2a', '#f7d9b0')}
${plate(725, 110)}${tier(725, 365, 170, 88, '#d7f0e8', '#ffffff')}${tier(725, 283, 110, 84, '#ffffff', '#7cc6b2')}
${plate(1015, 150)}<rect x="885" y="395" width="260" height="56" rx="8" fill="#ffe08a"/><path d="M885 402 L925 355 H1105 L1145 402 Z" fill="#fff6d8"/>${t(1015, 390, 'Happy Birthday', 20, '#b03060', 700, mid)}
${tag(165, '6 inch', 'from $55')}${tag(440, '8 inch', 'from $75')}${tag(725, 'Two tiers', 'from $150')}${tag(1015, 'Half sheet', 'from $85')}`;

// 2. A pipe that splits to creditors and stockholders
const pipe = (d, w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const cashScene = `<rect width="1200" height="675" fill="#0f2f3a"/>${t(60, 92, 'Where did the cash go?', 54, '#ffffff', 700)}
${pipe('M330 390 H620', 118, '#3b6b78')}${pipe('M330 390 H620', 94, '#4cc9a0')}
${pipe('M600 418 C740 418 720 520 880 520', 88, '#3b6b78')}${pipe('M600 352 C740 352 720 250 880 250', 48, '#3b6b78')}
${pipe('M596 418 C740 418 720 520 884 520', 66, '#4cc9a0')}${pipe('M596 352 C740 352 720 250 884 250', 28, '#f4b942')}
<path d="M60 560 V300 L150 245 V300 L240 245 V300 L330 245 V560 Z" fill="#dfeff0"/>${[95, 185, 275].map(x => `<rect x="${x - 22}" y="350" width="44" height="44" fill="#0f2f3a"/>`).join('')}<rect x="160" y="470" width="70" height="90" fill="#3b6b78"/>
${t(195, 605, 'Cash flow from assets', 26, '#dfeff0', 400, mid)}${t(470, 406, '$50,000', 44, '#0f2f3a', 700, mid)}
<rect x="880" y="175" width="270" height="150" rx="14" fill="#f4b942"/>${t(1015, 230, 'To creditors', 28, '#3b2a00', 400, mid)}${t(1015, 288, '$15,000', 50, '#3b2a00', 700, mid)}
<rect x="880" y="435" width="270" height="170" rx="14" fill="#4cc9a0"/>${t(1015, 500, 'To stockholders', 28, '#063b2a', 400, mid)}${t(1015, 562, '$35,000', 50, '#063b2a', 700, mid)}`;

// 3. Plow truck, cleared driveway and depth gauge
const flakes = [...Array(46)].map((_, i) => `<circle cx="${(i * 197) % 1200}" cy="${(i * 113) % 420}" r="${3 + (i % 4)}" fill="#ffffff" opacity=".85"/>`).join('');
const gauge = [[12, '$65'], [9, '$60'], [6, '$55'], [3, '$50']].map(([inch, price], i) => `<line x1="985" y1="${190 + i * 92}" x2="1012" y2="${190 + i * 92}" stroke="#0c2d48" stroke-width="5"/>${t(972, 199 + i * 92, `${inch} in`, 26, '#0c2d48', 700, end)}${t(1072, 201 + i * 92, price, 34, '#c2410c', 700)}`).join('');
const snowScene = `<rect width="1200" height="675" fill="#a9cfe6"/>${flakes}<path d="M0 470 Q300 430 600 470 T1200 455 V675 H0 Z" fill="#ffffff"/><path d="M0 560 H640 V675 H0 Z" fill="#5a6673"/>
<rect x="60" y="250" width="230" height="215" fill="#b4533c"/><path d="M35 258 L175 150 L315 258 Z" fill="#ffffff"/><rect x="100" y="345" width="150" height="120" fill="#f3f6f8"/>${[375, 405, 435].map(y => `<line x1="100" y1="${y}" x2="250" y2="${y}" stroke="#a9b7c2" stroke-width="4"/>`).join('')}
<rect x="330" y="455" width="215" height="95" rx="10" fill="#e07a1f"/><path d="M440 455 V385 H500 L545 455 Z" fill="#e07a1f"/><path d="M455 450 V400 H494 L526 450 Z" fill="#d9f0ff"/><circle cx="385" cy="560" r="34" fill="#1b2a33"/><circle cx="385" cy="560" r="14" fill="#cfd8dc"/><circle cx="500" cy="560" r="34" fill="#1b2a33"/><circle cx="500" cy="560" r="14" fill="#cfd8dc"/>
<path d="M590 470 Q560 535 605 598 L628 598 Q592 535 614 470 Z" fill="#f4c20d"/><rect x="545" y="522" width="38" height="13" fill="#1b2a33"/><path d="M620 598 Q640 470 730 520 Q800 480 850 598 Z" fill="#eef7fc"/>
<rect x="860" y="60" width="310" height="560" rx="20" fill="#ffffff" stroke="#0369a1" stroke-width="5"/>${t(1015, 115, 'Example driveway', 26, '#0c2d48', 700, mid)}<rect x="1012" y="160" width="46" height="400" rx="8" fill="#d6ecf8"/><rect x="1012" y="375" width="46" height="185" rx="8" fill="#6db6dd"/>${gauge}${t(1015, 598, 'price per visit', 24, '#0c2d48', 400, mid)}
<rect x="40" y="34" width="720" height="84" rx="12" fill="#0c2d48"/>${t(66, 92, 'Snow removal price per visit', 41, '#ffffff', 700)}`;

for (const [folder, name, body] of [['blog', 'how-much-does-a-custom-cake-cost', cakeScene], ['blog', 'cash-flow-to-stockholders-and-creditors', cashScene], ['tools', 'snow-removal-price-calculator', snowScene]]) {
  const buf = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="DejaVu Sans, Arial, sans-serif">${body}</g></svg>`), out = `public/images/${folder}/${name}-20261231`;
  await sharp(buf).webp({quality: 86}).toFile(`${out}.webp`);
  await sharp(buf).resize(800).webp({quality: 84}).toFile(`${out}-800.webp`);
  await sharp(buf).resize(400).webp({quality: 82}).toFile(`${out}-400.webp`);
}
