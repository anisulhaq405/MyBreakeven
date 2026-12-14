// Cover image for the Batch N4 guide (survey figure from Fresh Cup 2023; café example from the guide).
import sharp from 'sharp';
const name = 'how-much-do-coffee-shop-owners-make-20261214';
const card = (x, head, big, l1, l2) => `<rect x="${x}" y="250" width="520" height="300" rx="22" fill="#ffffff" stroke="#f0d2b8" stroke-width="3"/><text x="${x+36}" y="310" font-size="30" font-weight="700" fill="#9a4a12">${head}</text><text x="${x+36}" y="385" font-size="52" font-weight="700" fill="#5b2a0c">${big}</text><text x="${x+36}" y="445" font-size="28" fill="#5b2a0c">${l1}</text><text x="${x+36}" y="500" font-size="28" fill="#5b2a0c">${l2}</text>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><g font-family="DejaVu Sans, Arial, sans-serif"><rect width="1200" height="675" fill="#fdf4ec"/><text x="60" y="96" font-size="28" font-weight="700" fill="#9a4a12" letter-spacing="4">COFFEE SHOP OWNER INCOME</text><text x="60" y="175" font-size="54" font-weight="700" fill="#5b2a0c">What café owners take home</text>${card(60,'Survey average','$48,234 / year','Coffee shop owners','Fresh Cup 2023 survey')}${card(620,'Example café','$54,000 / year','2,600 orders a month','$7.50 left per order')}<text x="60" y="612" font-size="24" fill="#4a5560">Illustrative example · check your own numbers at mybreakeven.com</text><rect x="1060" y="585" width="80" height="50" rx="10" fill="#f6d3b5"/></g></svg>`;
const buf = Buffer.from(svg);
await sharp(buf).webp({quality:86}).toFile(`public/images/blog/${name}.webp`);
await sharp(buf).resize(800).webp({quality:84}).toFile(`public/images/blog/${name}-800.webp`);
await sharp(buf).resize(400).webp({quality:82}).toFile(`public/images/blog/${name}-400.webp`);
console.log(name);
