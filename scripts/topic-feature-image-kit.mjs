// Drawing kit for topic-specific featured images (December 15, 2026).
// Every page gets its own visual built from the formula and worked example on that page,
// so featured images explain the topic instead of repeating one photo template.
export const W = 1200, H = 675;
const F = 'Inter,DejaVu Sans,Arial,sans-serif';
export const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export const text = (x, y, s, size, fill = '#111934', weight = 700, extra = '') =>
  `<text x="${x}" y="${y}" font-family="${F}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${esc(s)}</text>`;
const mid = (x, y, s, size, fill, weight = 700) => text(x, y, s, size, fill, weight, 'text-anchor="middle"');
const card = (x, y, w, h, fill = '#fff', stroke = '#dde4f2', r = 18) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const label = (x, y, s, color) => text(x, y, s.toUpperCase(), 15, color, 800, 'letter-spacing="2"');

// Shared frame: kicker, headline, visual area (64..1136 x 170..590) and footer line.
function frame(spec, body) {
  const {bg, accent} = spec.theme;
  const note = spec.note ? text(300, 640, spec.note, 16, '#7a8399', 500) : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${bg}"/>`
    + `<rect x="0" y="0" width="${W}" height="8" fill="${accent}"/>`
    + text(64, 74, spec.kicker.toUpperCase(), 19, accent, 800, 'letter-spacing="2.5"')
    + text(64, 128, spec.title, spec.title.length > 44 ? 40 : 46, '#111934', 800)
    + body + text(64, 640, 'mybreakeven.com', 18, '#7a8399', 600) + note + '</svg>';
}

// Dark formula panel used beside several visuals.
function formulaPanel(x, y, w, h, spec) {
  const {dark, light} = spec.theme;
  let s = card(x, y, w, h, dark, dark, 20) + label(x + 30, y + 50, spec.panel.label || 'The formula', light);
  let yy = y + 96;
  for (const line of spec.panel.lines) {
    const [str, kind] = Array.isArray(line) ? line : [line, 'body'];
    const size = kind === 'big' ? 34 : kind === 'head' ? 26 : kind === 'small' ? 18 : 22;
    const fill = kind === 'big' ? '#4ade80' : kind === 'head' ? '#fff' : kind === 'label' ? light : '#e2e8f0';
    if (kind === 'label') { yy += 10; s += label(x + 30, yy, str, light); yy += 38; continue; }
    if (kind === 'rule') { s += `<line x1="${x + 30}" y1="${yy - 18}" x2="${x + w - 30}" y2="${yy - 18}" stroke="#fff" stroke-width="3"/>`; yy += 22; continue; }
    s += text(x + 30, yy, str, size, fill, kind === 'body' || kind === 'small' ? 600 : 800);
    yy += size + (kind === 'big' ? 22 : 18);
  }
  return s;
}
const money = n => '$' + n.toLocaleString('en-US', {maximumFractionDigits: 2});

// 1. Cost and revenue lines crossing at break-even.
function breakEvenChart(spec) {
  const {accent} = spec.theme, d = spec.data;
  const x0 = 64 + 70, x1 = 64 + 610, y0 = 175 + 350, fy = 175 + 270, cy1 = 175 + 80, sy1 = 175 + 30;
  const t = (y0 - fy) / ((y0 - sy1) - (fy - cy1)); const bx = x0 + t * (x1 - x0), by = y0 - t * (y0 - sy1);
  return card(64, 175, 640, 410) + `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#94a3b8" stroke-width="2"/><line x1="${x0}" y1="${175 + 40}" x2="${x0}" y2="${y0}" stroke="#94a3b8" stroke-width="2"/>`
    + `<line x1="${x0}" y1="${fy}" x2="${x1}" y2="${fy}" stroke="#f59e0b" stroke-width="4" stroke-dasharray="10 8"/>` + text(x0 + 330, y0 - 60, d.fixedLabel, 17, '#b45309')
    + `<path d="M${x0} ${y0} L${bx} ${by} L${x0} ${fy}Z" fill="#ef4444" opacity=".1"/><path d="M${bx} ${by} L${x1} ${sy1} L${x1} ${cy1}Z" fill="#16a34a" opacity=".15"/>`
    + `<line x1="${x0}" y1="${fy}" x2="${x1}" y2="${cy1}" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>` 
    + `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${sy1}" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>` + `<rect x="${x0}" y="${175 + 22}" width="26" height="6" fill="#16a34a"/>` + text(x0 + 34, 175 + 31, 'Sales', 16, '#15803d') + `<rect x="${x0 + 100}" y="${175 + 22}" width="26" height="6" fill="#ef4444"/>` + text(x0 + 134, 175 + 31, 'Total costs', 16, '#dc2626')
    + `<line x1="${bx}" y1="${by}" x2="${bx}" y2="${y0}" stroke="#111934" stroke-width="2" stroke-dasharray="4 5"/><circle cx="${bx}" cy="${by}" r="13" fill="#111934"/><circle cx="${bx}" cy="${by}" r="6" fill="#fff"/>`
    + `<rect x="${bx - 260}" y="${by - 62}" width="${d.pointLabel.length * 10 + 30}" height="38" rx="19" fill="${accent}"/>` + text(bx - 245, by - 36, d.pointLabel, 17, '#fff')
    + text(x0 + 60, y0 - 25, 'LOSS', 20, '#dc2626', 800) + text(x1 - 140, by + 40, 'PROFIT', 20, '#15803d', 800) + text(x0 + 220, y0 + 36, d.axis || 'Units sold →', 16, '#64748b', 600)
    + formulaPanel(740, 175, 396, 410, spec);
}

// 2. Horizontal split bar (two or more segments) with a total line and a formula strip.
function splitBar(spec) {
  const d = spec.data, total = d.segments.reduce((a, s) => a + s.value, 0); let narrow = 0, x = 64, s = text(64, 200, d.heading, 22, '#334155');
  d.segments.forEach((seg, i) => {
    const w = 1072 * seg.value / total;
    s += `<rect x="${x}" y="220" width="${w}" height="92" fill="${seg.color}" ${i === 0 ? 'rx="16"' : ''}/>`;
    if (i === 0 && d.segments.length > 1) s += `<rect x="${x + w - 16}" y="220" width="16" height="92" fill="${seg.color}"/>`;
    if (i === d.segments.length - 1 && i > 0) s += `<rect x="${x}" y="220" width="${w}" height="92" rx="16" fill="${seg.color}"/><rect x="${x}" y="220" width="16" height="92" fill="${seg.color}"/>`;
    if (w < 170) { narrow++; const lx = Math.min(x + 4, 1136 - (seg.label.length + seg.amount.length + 1) * 8.6 - 22), ly = 330 + (narrow % 2) * 24; s += `<rect x="${lx}" y="${ly}" width="12" height="12" rx="3" fill="${seg.color}"/>` + text(lx + 18, ly + 12, `${seg.label} ${seg.amount}`, 15, '#334155', 700); }
    else s += text(x + 20, 258, seg.label, w < 260 ? 17 : 21, '#fff', 700) + text(x + 20, 293, seg.amount, w < 260 ? 22 : 28, '#fff', 800);
    x += w;
  });
  if (d.marker) { const mx = 64 + 1072 * d.marker.at; s += `<line x1="${mx}" y1="206" x2="${mx}" y2="330" stroke="#111934" stroke-width="3" stroke-dasharray="6 5"/>` + text(mx + 10, 352, d.marker.label, 17, '#b91c1c'); }
  s += `<path d="M64 382 h1072 M64 372 v20 M1136 372 v20" stroke="#111934" stroke-width="2"/>` + mid(600, 414, d.totalLabel, 22, '#111934', 800);
  s += card(64, 448, 1072, 132, spec.theme.dark, spec.theme.dark, 20) + text(96, 500, d.formula, 25, spec.theme.light, 700) + text(96, 548, d.result, 23, '#fff', 700);
  return s;
}

// 3. Waterfall: starting amount, deductions, what is left.
function waterfall(spec) {
  const d = spec.data, base = 560, top = 250, max = d.start.value, scale = (base - top) / max, n = d.steps.length + 2;
  const gap = 24, bw = (1072 - gap * (n - 1)) / n; let s = `<line x1="64" y1="${base}" x2="1136" y2="${base}" stroke="#94a3b8" stroke-width="2"/>`;
  let level = max, x = 64;
  const bar = (x, yTop, h, color, amount, name, sub) => {
    let r = `<rect x="${x}" y="${yTop}" width="${bw}" height="${Math.max(h, 6)}" rx="10" fill="${color}"/>`;
    const inside = h > 90; const ty = inside ? yTop + 44 : yTop - 14 - (sub ? 22 : 0);
    r += text(x + 12, ty, amount, bw < 140 ? 21 : 28, inside ? '#fff' : color === '#ef4444' ? '#dc2626' : '#111934', 800);
    if (sub) r += text(x + 12, ty + 26, sub, 15, inside ? '#fff' : '#64748b', 600);
    r += text(x + 4, base + 30, name, bw < 140 ? 15 : 18, '#334155', 700); return r;
  };
  s += bar(x, base - max * scale, max * scale, spec.theme.accent, d.start.amount, d.start.name, d.start.sub); x += bw + gap;
  for (const st of d.steps) { const h = st.value * scale; s += bar(x, base - level * scale, h, '#ef4444', st.amount, st.name, st.sub); level -= st.value; x += bw + gap; }
  s += bar(x, base - level * scale, level * scale, '#16a34a', d.end.amount, d.end.name, d.end.sub);
  return s;
}

// 4. Equation tiles: a + b ... = result, with a result banner.
function equation(spec) {
  const d = spec.data, n = d.terms.length, ow = 44, tw = (1072 - ow * (n - 1)) / n; let s = '';
  d.terms.forEach((t, i) => {
    const x = 64 + i * (tw + ow);
    s += card(x, 180, tw, 170, '#fff', spec.theme.soft) + text(x + 20, 220, t.label, n > 4 ? 16 : 19, '#6b7280', 700) + text(x + 20, 280, t.value, n > 4 ? 28 : 38, '#111934', 800);
    if (t.sub) s += text(x + 20, 320, t.sub, n > 4 ? 13 : 16, '#6b7280', 600);
    if (i < n - 1) s += mid(x + tw + ow / 2, 282, d.ops[i], 44, spec.theme.accent, 800);
  });
  s += card(64, 390, 1072, 190, spec.theme.dark, spec.theme.dark, 22) + text(104, 462, d.formula, 27, spec.theme.light, 700) + text(104, 532, d.result, 50, '#fff', 800);
  return s;
}

// 5. Semi-circle gauge with a needle and a formula panel.
function gauge(spec) {
  const d = spec.data, cx = 64 + 300, cy = 175 + 330, r = 210; let s = card(40, 175, 600, 410);
  const pt = f => [cx - r * Math.cos(Math.PI * f), cy - r * Math.sin(Math.PI * f)];
  const seg = (a, b, c) => { const [x0, y0] = pt(a), [x1, y1] = pt(b); return `<path d="M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}" fill="none" stroke="${c}" stroke-width="46"/>`; };
  const f = (d.value - d.min) / (d.max - d.min);
  s += seg(0, f, d.lowColor || '#fca5a5') + seg(f, 1, d.highColor || '#86efac');
  const [nx, ny] = [cx - 170 * Math.cos(Math.PI * f), cy - 170 * Math.sin(Math.PI * f)];
  s += `<line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="#111934" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="18" fill="#111934"/>`;
  s += text(cx - r - 20, cy + 50, d.minLabel, 22, '#64748b') + text(cx + r - 20, cy + 50, d.maxLabel, 22, '#64748b');
  const [lx, ly] = pt(f); s += mid(lx, ly - 40, d.valueLabel, 30, '#111934', 800);
  s += text(cx - 150, cy - 30, d.lowText, 20, '#b91c1c', 800) + text(cx + 45, cy - 30, d.highText, 20, '#15803d', 800);
  return s + formulaPanel(680, 175, 456, 410, spec);
}

// 6. Vertical bars over time (book value, cumulative cash, growth) with an optional target line.
function columns(spec) {
  const d = spec.data, n = d.bars.length, left = 64, width = d.panel ? 640 : 1072, base = 540, top = 270;
  const max = Math.max(...d.bars.map(b => b.value), d.target?.value || 0); const gap = 22, bw = (width - 60 - gap * (n - 1)) / n;
  let s = card(left, 175, width, 410) + text(left + 30, 214, d.heading, 19, '#334155');
  d.bars.forEach((b, i) => {
    const h = (base - top) * b.value / max, x = left + 30 + i * (bw + gap);
    s += `<rect x="${x}" y="${base - h}" width="${bw}" height="${h}" rx="8" fill="${b.color || spec.theme.accent}"/>` + mid(x + bw / 2, base - h - 10, b.amount, n > 5 ? 15 : 19, '#111934', 800) + mid(x + bw / 2, base + 28, b.name, n > 5 ? 14 : 17, '#475569', 700);
  });
  if (d.target) { const ty = base - (base - top) * d.target.value / max; s += `<line x1="${left + 20}" y1="${ty}" x2="${left + width - 20}" y2="${ty}" stroke="#ef4444" stroke-width="3" stroke-dasharray="9 7"/><rect x="${left + 24}" y="${ty - 34}" width="${d.target.label.length * 9 + 20}" height="28" rx="8" fill="#fff" stroke="#fecaca"/>` + text(left + 34, ty - 14, d.target.label, 16, '#dc2626'); }
  return s + (d.panel ? formulaPanel(740, 175, 396, 410, spec) : '');
}

// 7. Side-by-side comparison cards.
function compare(spec) {
  const d = spec.data, n = d.cols.length, gap = 28, cw = (1072 - gap * (n - 1)) / n; let s = '';
  d.cols.forEach((c, i) => {
    const x = 64 + i * (cw + gap), hi = c.highlight;
    s += card(x, 175, cw, d.footer ? 290 : 400, hi ? spec.theme.dark : '#fff', hi ? spec.theme.dark : spec.theme.soft, 20);
    s += label(x + 28, 220, c.name, hi ? spec.theme.light : spec.theme.accent);
    let y = 270; for (const [k, v] of c.rows) { s += text(x + 28, y, k, 18, hi ? '#cbd5e1' : '#6b7280', 600) + text(x + 28, y + 36, v, 30, hi ? '#fff' : '#111934', 800); y += 82; }
  });
  if (d.footer) s += card(64, 490, 1072, 90, spec.theme.soft, spec.theme.soft, 18) + text(96, 545, d.footer, 24, '#111934', 800);
  return s;
}

// 8. Required volume against capacity.
function capacity(spec) {
  const d = spec.data, max = Math.max(d.need.value, d.have.value) * 1.08; let s = '';
  if (d.unit) s += card(64, 175, 1072, 120, '#fff', spec.theme.soft) + label(92, 212, d.unit.label, spec.theme.accent) + text(92, 262, d.unit.text, 28, '#111934', 800);
  const rows = [[d.need, '#ef4444'], [d.have, spec.theme.accent]]; let y = d.unit ? 330 : 200;
  for (const [r, c] of rows) { const w = 760 * r.value / max; s += text(64, y + 22, r.name, 20, '#334155') + `<rect x="64" y="${y + 36}" width="${w}" height="58" rx="14" fill="${c}"/>` + text(84 + 0, y + 76, r.amount, 26, '#fff', 800); y += 116; }
  s += card(870, d.unit ? 330 : 200, 266, 210, spec.theme.dark, spec.theme.dark, 20) + label(894, (d.unit ? 330 : 200) + 44, d.verdict.label, spec.theme.light);
  d.verdict.lines.forEach((l, i) => { s += text(894, (d.unit ? 330 : 200) + 92 + i * 34, l, i === 0 ? 30 : 18, i === 0 ? '#fca5a5' : '#e2e8f0', i === 0 ? 800 : 600); });
  return s;
}

// 9. Funnel of shrinking stages.
function funnel(spec) {
  const d = spec.data, n = d.stages.length, h = Math.min(78, 380 / n - 8); let s = '';
  d.stages.forEach((st, i) => {
    const w = 700 - i * (420 / (n - 1 || 1)), x = 64 + (700 - w) / 2, y = 180 + i * (h + 10);
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${spec.theme.accent}" opacity="${1 - i * 0.12}"/>` + mid(64 + 350, y + h / 2 + 9, `${st.amount}  ${st.name}`, 22, '#fff', 800);
  });
  return s + formulaPanel(800, 175, 336, 410, spec);
}

// 10. Two-step timeline with entries.
function timeline(spec) {
  const d = spec.data, n = d.events.length, cw = (1072 - 40 * (n - 1)) / n; let s = `<line x1="104" y1="250" x2="1096" y2="250" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>`;
  d.events.forEach((e, i) => {
    const x = 64 + i * (cw + 40); s += `<circle cx="${x + cw / 2}" cy="250" r="22" fill="${e.color}"/>` + mid(x + cw / 2, 212, e.when, 24, '#111934', 800);
    s += card(x, 300, cw, 230, '#fff', spec.theme.soft) + text(x + 24, 346, e.title, n > 2 ? 19 : 22, '#111934', 800);
    e.lines.forEach((l, j) => { s += text(x + 24, 392 + j * 40, l, j === 0 ? (n > 2 ? 19 : 22) : (n > 2 ? 16 : 18), j === 0 ? e.color : '#6b7280', j === 0 ? 800 : 600); });
  });
  return s;
}

// 11. Grid of result tiles.
function tiles(spec) {
  const d = spec.data, cols = d.cols || 3, rows = Math.ceil(d.tiles.length / cols), gap = 22, tw = (1072 - gap * (cols - 1)) / cols, th = ((d.footer ? 300 : 405) - gap * (rows - 1)) / rows; let s = '';
  d.tiles.forEach((t, i) => {
    const x = 64 + (i % cols) * (tw + gap), y = 178 + Math.floor(i / cols) * (th + gap);
    s += card(x, y, tw, th, '#fff', spec.theme.soft) + label(x + 24, y + 38, t.name, spec.theme.accent) + text(x + 24, y + 38 + th * 0.42, t.value, rows > 1 ? 36 : 44, '#111934', 800);
    if (t.sub) s += text(x + 24, y + th - 22, t.sub, 16, '#6b7280', 600);
  });
  if (d.footer) s += card(64, 500, 1072, 82, spec.theme.dark, spec.theme.dark, 18) + text(96, 551, d.footer, 23, '#fff', 700);
  return s;
}

// 12. Numbered steps.
function steps(spec) {
  const d = spec.data, n = d.steps.length, gap = 26, cw = (1072 - gap * (n - 1)) / n; let s = '';
  d.steps.forEach((st, i) => {
    const x = 64 + i * (cw + gap), last = i === n - 1;
    s += card(x, 180, cw, 330, last ? spec.theme.dark : '#fff', last ? spec.theme.dark : spec.theme.soft, 20);
    s += `<circle cx="${x + 46}" cy="230" r="24" fill="${spec.theme.accent}"/>` + mid(x + 46, 239, String(i + 1), 24, '#fff', 800);
    s += text(x + 28, 302, st.title, 21, last ? spec.theme.light : '#475569', 800);
    st.lines.forEach((l, j) => { s += text(x + 28, 352 + j * 44, l, j === st.lines.length - 1 ? 30 : 21, last ? '#fff' : '#111934', j === st.lines.length - 1 ? 800 : 600); });
  });
  return s;
}

// 13. Month calendar with highlighted charged days.
function calendar(spec) {
  const d = spec.data; let s = card(64, 175, 600, 410) + text(94, 218, d.month, 22, '#111934', 800);
  ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach((w, i) => { s += mid(118 + i * 78, 254, w, 16, '#64748b', 700); });
  for (let day = 1; day <= d.days; day++) {
    const idx = d.startWeekday + day - 1, cx = 118 + (idx % 7) * 78, cy = 292 + Math.floor(idx / 7) * 54, on = day >= d.from && day <= d.to;
    if (on) s += `<rect x="${cx - 30}" y="${cy - 24}" width="60" height="42" rx="10" fill="${spec.theme.accent}"/>`;
    s += mid(cx, cy + 4, String(day), 18, on ? '#fff' : '#334155', on ? 800 : 600);
  }
  return s + formulaPanel(700, 175, 436, 410, spec);
}

// 14. Grid of people or units (dots) with a price panel.
function dots(spec) {
  const d = spec.data; let s = card(64, 175, 600, 410) + text(94, 216, d.heading, 20, '#334155');
  for (let i = 0; i < d.count; i++) { const cx = 112 + (i % 20) * 27, cy = 256 + Math.floor(i / 20) * 54; s += `<circle cx="${cx}" cy="${cy - 8}" r="8" fill="${spec.theme.accent}"/><path d="M${cx - 11} ${cy + 16} q11 -22 22 0z" fill="${spec.theme.accent}"/>`; }
  return s + formulaPanel(700, 175, 436, 410, spec);
}

// 15. Balance steps over days (line of credit) or a declining loan balance with a balloon.
function stepLine(spec) {
  const d = spec.data, left = 104, right = 664, base = 540, top = 285, max = d.max, totalX = d.points.at(-1).x;
  let s = card(64, 175, 640, 410) + text(94, 216, d.heading, 19, '#334155') + `<line x1="${left}" y1="${base}" x2="${right}" y2="${base}" stroke="#94a3b8" stroke-width="2"/>`;
  const X = x => left + (right - left) * x / totalX, Y = v => base - (base - top) * v / max;
  let path = '';
  d.points.forEach((p, i) => { path += (i ? ' L' : 'M') + X(p.x) + ' ' + Y(p.v); });
  s += `<path d="${path} L${X(totalX)} ${base} L${left} ${base}Z" fill="${spec.theme.accent}" opacity=".14"/><path d="${path}" fill="none" stroke="${spec.theme.accent}" stroke-width="6" stroke-linejoin="round"/>`;
  for (const l of d.labels) s += mid(X(l.x), Y(l.v) - 14, l.text, 17, '#111934', 800);
  for (const t of d.ticks) s += mid(X(t.x), base + 28, t.text, 15, '#64748b', 700);
  if (d.balloon) s += `<line x1="${X(d.balloon.x)}" y1="${Y(d.balloon.v)}" x2="${X(d.balloon.x)}" y2="${base}" stroke="#ef4444" stroke-width="10"/>` + text(X(d.balloon.x) - 190, Y(d.balloon.v) + 60, d.balloon.text, 18, '#dc2626');
  return s + formulaPanel(740, 175, 396, 410, spec);
}

// 16. Smooth growth curve towards a target (no further deposits).
function curve(spec) {
  const d = spec.data; let s = card(64, 175, 640, 410) + text(94, 216, d.heading, 19, '#334155');
  s += `<line x1="104" y1="540" x2="664" y2="540" stroke="#94a3b8" stroke-width="2"/><line x1="104" y1="270" x2="664" y2="270" stroke="#16a34a" stroke-width="3" stroke-dasharray="9 7"/>` + text(470, 258, d.targetLabel, 17, '#15803d');
  s += `<path d="M104 470 C 300 450, 480 360, 664 270" fill="none" stroke="${spec.theme.accent}" stroke-width="7"/><circle cx="104" cy="470" r="11" fill="${spec.theme.accent}"/><circle cx="664" cy="270" r="13" fill="#16a34a"/>`;
  s += text(118, 504, d.startLabel, 17, '#111934') + mid(384, 568, d.axis, 15, '#64748b', 700);
  return s + formulaPanel(740, 175, 396, 410, spec);
}

export const layouts = {breakEvenChart, splitBar, waterfall, equation, gauge, columns, compare, capacity, funnel, timeline, tiles, steps, calendar, dots, stepLine, curve};
export const renderSpec = spec => frame(spec, layouts[spec.layout](spec));
export {money};
