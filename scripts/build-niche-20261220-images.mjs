// Cover images for the 2026-12-20 niche guides. Each card uses its own topic colours and figures from the guide.
import sharp from 'sharp';
const card = (x, c, head, big, l1, l2) => `<rect x="${x}" y="250" width="520" height="300" rx="22" fill="#ffffff" stroke="${c.line}" stroke-width="3"/><text x="${x+36}" y="310" font-size="30" font-weight="700" fill="${c.accent}">${head}</text><text x="${x+36}" y="385" font-size="50" font-weight="700" fill="${c.ink}">${big}</text><text x="${x+36}" y="445" font-size="28" fill="${c.ink}">${l1}</text><text x="${x+36}" y="500" font-size="28" fill="${c.ink}">${l2}</text>`;
const pages = [
  ['how-much-to-charge-for-airbnb-cleaning-20261220', {bg:'#fff1f0', accent:'#c2413a', ink:'#5a1d1a', line:'#f3c5c1'}, 'AIRBNB TURNOVER CLEANING', 'What to charge per turnover',
    ['Typical turnover','$75–$250','Average about $150','HomeGuide 2026'], ['2-bedroom example','$137','2.5 hours, $24 labor','30% target margin'],
    // bed + key icon
    `<rect x="1010" y="70" width="130" height="60" rx="10" fill="#f3c5c1"/><rect x="1010" y="110" width="130" height="18" fill="#c2413a"/><circle cx="1040" cy="92" r="14" fill="#ffffff"/>`],
  ['how-much-to-charge-for-window-cleaning-20261220', {bg:'#eef6fc', accent:'#1f6fa8', ink:'#0f3550', line:'#c4ddef'}, 'WINDOW CLEANING PRICES', 'What to charge per window',
    ['Inside and outside','$8–$16','per standard window','HomeGuide 2026'], ['20-window house','$175','About $8.75 a window','30% target margin'],
    // window icon
    `<rect x="1030" y="50" width="110" height="110" rx="6" fill="#ffffff" stroke="#1f6fa8" stroke-width="6"/><line x1="1085" y1="50" x2="1085" y2="160" stroke="#1f6fa8" stroke-width="6"/><line x1="1030" y1="105" x2="1140" y2="105" stroke="#1f6fa8" stroke-width="6"/>`],
  ['how-much-do-food-truck-owners-make-20261220', {bg:'#fff8e6', accent:'#b45309', ink:'#4a2a05', line:'#f3dca8'}, 'FOOD TRUCK OWNER INCOME', 'What truck owners take home',
    ['Average revenue','$297,000','per truck business','Census 2022, via Toast'], ['Example truck','$58,056 / yr','1,000 orders a month','$9.52 left per order'],
    // truck icon
    `<rect x="990" y="70" width="110" height="70" rx="8" fill="#f3b234"/><rect x="1100" y="92" width="45" height="48" rx="6" fill="#b45309"/><circle cx="1020" cy="148" r="14" fill="#4a2a05"/><circle cx="1115" cy="148" r="14" fill="#4a2a05"/><rect x="1005" y="84" width="60" height="22" fill="#ffffff"/>`],
  ['whatnot-seller-fees-20261220', {bg:'#f5f1ff', accent:'#6d3fd1', ink:'#2b1660', line:'#dccff8'}, 'WHATNOT SELLER FEES', 'How much Whatnot takes',
    ['Standard fees','8% + 2.9%','plus $0.30 per order','Whatnot, Dec 2026'], ['$50 item example','$6.10 fees','$8 shipping, $4 tax','You keep $43.90'],
    // live / play icon
    `<circle cx="1085" cy="105" r="55" fill="#6d3fd1"/><polygon points="1068,80 1068,130 1110,105" fill="#ffffff"/>`],
];
for (const [name, c, kicker, headline, a, b, icon] of pages) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="DejaVu Sans, Arial, sans-serif"><rect width="1200" height="675" fill="${c.bg}"/>${icon}<text x="60" y="96" font-size="28" font-weight="700" fill="${c.accent}" letter-spacing="4">${kicker}</text><text x="60" y="175" font-size="54" font-weight="700" fill="${c.ink}">${headline}</text>${card(60,c,...a)}${card(620,c,...b)}<text x="60" y="612" font-size="24" fill="#4a5560">Illustrative example · check your own numbers at mybreakeven.com</text></g></svg>`;
  const buf = Buffer.from(svg);
  await sharp(buf).webp({quality:86}).toFile(`public/images/blog/${name}.webp`);
  await sharp(buf).resize(800).webp({quality:84}).toFile(`public/images/blog/${name}-800.webp`);
  await sharp(buf).resize(400).webp({quality:82}).toFile(`public/images/blog/${name}-400.webp`);
  console.log(name);
}
