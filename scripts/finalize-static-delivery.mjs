// Runs after create-pages. Two jobs on the built dist/ folder:
// 1. Printable worksheet HTML files in /downloads/ are companions to a guide,
//    not search landing pages. Give every one the same "noindex,follow"
//    robots tag so Google ranks the guide instead of the worksheet.
// 2. Write a branded dist/404.html. public/.htaccess serves it through
//    ErrorDocument, so a wrong URL shows MyBreakeven (with a real 404 status)
//    instead of the hosting provider's default page.
import { readdir, readFile, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const downloads = new URL('downloads/', dist);
const robots = '<meta name="robots" content="noindex,follow">';

let worksheets = 0;
for (const name of await readdir(downloads)) {
  if (!name.endsWith('.html')) continue;
  const file = new URL(name, downloads);
  const html = await readFile(file, 'utf8');
  const withoutRobots = html.replace(/<meta name="robots" content="[^"]*"\s*\/?>/gi, '');
  const next = withoutRobots.includes('<meta name="viewport"')
    ? withoutRobots.replace(/(<meta name="viewport"[^>]*>)/i, `$1${robots}`)
    : withoutRobots.replace(/<head>/i, `<head>${robots}`);
  if (!next.includes(robots)) throw new Error(`Could not add robots tag to downloads/${name}`);
  if (next !== html) await writeFile(file, next);
  worksheets += 1;
}

const notFound = `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,follow">
<title>Page not found | MyBreakeven</title>
<link rel="icon" href="/favicon.ico">
<meta name="theme-color" content="#0b1f33">
<style>
body{margin:0;font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#18233b;background:#f6f7fb}
header{background:#0b1f33;padding:14px 20px}
header a{display:inline-flex;align-items:center;gap:10px;color:#fff;font-weight:700;font-size:20px;text-decoration:none}
main{max-width:720px;margin:48px auto;padding:0 20px}
.code{color:#4935a8;font-weight:700;letter-spacing:.08em;margin:0}
h1{font-size:32px;line-height:1.2;margin:8px 0 12px}
ul{list-style:none;padding:0;margin:28px 0;display:grid;gap:12px}
li a{display:block;background:#fff;border:1px solid #d9deea;border-radius:10px;padding:14px 16px;color:#18233b;text-decoration:none}
li a:hover,li a:focus{border-color:#4935a8;outline:none}
li strong{display:block;color:#4935a8}
form{display:flex;gap:8px;flex-wrap:wrap}
input{flex:1 1 220px;font:inherit;padding:10px 12px;border:1px solid #8490a7;border-radius:8px}
button{font:inherit;background:#4935a8;color:#fff;border:0;border-radius:8px;padding:10px 18px;cursor:pointer}
</style>
</head>
<body>
<header><a href="/"><img src="/logo.svg?v=20260922" alt="" width="32" height="32">MyBreakeven</a></header>
<main>
<p class="code">ERROR 404</p>
<h1>We can't find that page</h1>
<p>The link may be old or mistyped. These pages will help you find what you were looking for.</p>
<ul>
<li><a href="/"><strong>Home</strong>Start with the break-even calculator.</a></li>
<li><a href="/tools/"><strong>All calculators</strong>Free break-even, pricing, profit and cash-flow calculators.</a></li>
<li><a href="/blogs/"><strong>All guides</strong>Simple step-by-step guides for small business numbers.</a></li>
</ul>
<form action="/search/" method="get" role="search">
<label for="q" class="code" style="flex-basis:100%;letter-spacing:0">Search the site</label>
<input id="q" name="q" type="search" placeholder="e.g. break-even point">
<button type="submit">Search</button>
</form>
</main>
</body>
</html>
`;
await writeFile(new URL('404.html', dist), notFound);

console.log('Static delivery:', { noindexWorksheets: worksheets, notFoundPage: '404.html' });
