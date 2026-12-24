// The chart drawn by the break-even chart maker, its reading slider and the PNG, SVG and CSV downloads.
import React, {useRef, useState} from 'react';
import {chartCsv} from './breakEvenChartEngine.js';

const W = 560, H = 430, LEFT = 84, RIGHT = 536, TOP = 92, BOTTOM = 360;
const INK = '#1f2f43', MUTED = '#526274', GRID = '#e3e8ee', SALES = '#2a78d6', COST = '#c2410c', FIXED = '#6b7787';
const LOSS_FILL = '#fbe3e1', PROFIT_FILL = '#dcf1e4';

export const cash = (value, currency, digits = 2) => (value < -0.004 ? '−' : '') + currency + new Intl.NumberFormat('en-US', {minimumFractionDigits: digits && Math.abs(value % 1) > 0.004 ? digits : 0, maximumFractionDigits: digits}).format(Math.abs(value));
const short = (value, currency, largest) => (value < 0 ? '−' : '') + currency + new Intl.NumberFormat('en-US', {notation: largest >= 100000 ? 'compact' : 'standard', maximumFractionDigits: 2}).format(Math.abs(value));
const unitText = value => new Intl.NumberFormat('en-US', {notation: value >= 100000 ? 'compact' : 'standard', maximumFractionDigits: 2}).format(value);

export function chartGeometry(r) {
  const ticks = r.view === 'profit' ? r.profitTicks : r.moneyTicks;
  const low = ticks[0], high = ticks.at(-1);
  return {ticks, x: units => LEFT + units / r.maxUnits * (RIGHT - LEFT), y: money => BOTTOM - (money - low) / (high - low) * (BOTTOM - TOP)};
}

const Text = ({x, y, children, size = 15, fill = INK, weight = 400, anchor = 'start', halo}) => <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor} {...(halo ? {stroke:'#ffffff', strokeWidth:4, paintOrder:'stroke', strokeLinejoin:'round'} : {})}>{children}</text>;

function Legend({items}) {
  let x = 16;
  return items.map(([label, color, dash]) => {
    const start = x;
    x += 40 + label.length * 7.6;
    return <g key={label}><line x1={start} x2={start + 22} y1={57} y2={57} stroke={color} strokeWidth="3" strokeDasharray={dash}/><Text x={start + 28} y={62} size={14}>{label}</Text></g>;
  });
}

export const ChartSvg = React.forwardRef(function ChartSvg({r, reading, onPoint}, ref) {
  const {ticks, x, y} = chartGeometry(r);
  const profitView = r.view === 'profit';
  const crossing = r.exact !== null && r.exact > 0 && r.exact <= r.maxUnits;
  const cx = crossing ? x(r.exact) : null, cy = crossing ? y(profitView ? 0 : r.breakEvenSales) : null;
  const value = (point, price) => profitView ? point.units * (price ?? r.price) - point.cost : point.units * (price ?? r.price);
  const start = r.at(0);
  const line = (from, to, color, props) => <line x1={x(0)} y1={y(from)} x2={x(r.maxUnits)} y2={y(to)} stroke={color} strokeWidth="3" {...props}/>;
  const area = points => points.map(([units, money]) => `${x(units)},${y(money)}`).join(' ');
  const base = point => profitView ? 0 : point.cost;
  const move = event => {
    const box = event.currentTarget.getBoundingClientRect();
    const share = ((event.clientX - box.left) / box.width * W - LEFT) / (RIGHT - LEFT);
    onPoint(Math.max(0, Math.min(1, share)) * r.maxUnits);
  };
  const areaLabels = crossing ? [['Loss', r.maxUnits * 0.02, '#9f2f25'], ['Profit', r.maxUnits * 0.98, '#166534']] : [];
  const labelLeft = crossing && cx > (LEFT + RIGHT) / 2;
  const legend = profitView
    ? [['Profit or loss', SALES], ...(r.newPrice === null ? [] : [['At new price', SALES, '7 5']])]
    : [['Sales', SALES], ['Total cost', COST], ['Fixed costs', FIXED, '4 4'], ...(r.newPrice === null ? [] : [['Sales, new price', SALES, '7 5']])];
  const summary = crossing ? `Break-even at ${unitText(r.units)} ${r.unitName}, ${cash(r.breakEvenSales, r.currency)} of sales.` : 'The lines do not cross inside this chart.';
  return <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H}`} width={W} height={H} fontFamily="Inter, Arial, sans-serif" role="img" aria-label={`${r.title}. ${summary}`} onPointerMove={onPoint && move} onPointerDown={onPoint && move}>
    <rect width={W} height={H} fill="#ffffff"/>
    <Text x={16} y={30} size={r.title.length > 42 ? 15 : 19} weight={700}>{r.title}</Text>
    <Legend items={legend}/>
    {crossing && <><polygon points={area([[0, value(start)], [0, base(start)], [r.exact, profitView ? 0 : r.breakEvenSales]])} fill={LOSS_FILL}/><polygon points={area([[r.exact, profitView ? 0 : r.breakEvenSales], [r.maxUnits, value(r.end)], [r.maxUnits, base(r.end)]])} fill={PROFIT_FILL}/></>}
    {ticks.map(tick => <g key={tick}><line x1={LEFT} x2={RIGHT} y1={y(tick)} y2={y(tick)} stroke={tick === 0 ? '#8391a1' : GRID} strokeWidth="1"/><Text x={LEFT - 8} y={y(tick) + 5} fill={MUTED} anchor="end">{short(tick, r.currency, Math.max(-ticks[0], ticks.at(-1)))}</Text></g>)}
    {r.unitTicks.map(tick => <Text key={tick} x={x(tick)} y={BOTTOM + 22} fill={MUTED} anchor={x(tick) > RIGHT - 12 ? 'end' : 'middle'}>{unitText(tick)}</Text>)}
    <Text x={(LEFT + RIGHT) / 2} y={BOTTOM + 48} fill={MUTED} anchor="middle">{`Number of ${r.unitName}`}</Text>
    {!profitView && line(r.fixed, r.fixed, FIXED, {strokeWidth:2, strokeDasharray:'4 4'})}
    {!profitView && line(start.cost, r.end.cost, COST)}
    {r.newEnd && line(value(start, r.newPrice), value(r.newEnd, r.newPrice), SALES, {strokeWidth:2, strokeDasharray:'7 5'})}
    {line(value(start), value(r.end), SALES)}
    {crossing && <><line x1={cx} x2={cx} y1={cy} y2={BOTTOM} stroke={INK} strokeWidth="1.5" strokeDasharray="3 4"/><circle cx={cx} cy={cy} r="7" fill={INK} stroke="#ffffff" strokeWidth="2"/></>}
    {reading && <g data-reading=""><line x1={x(reading.units)} x2={x(reading.units)} y1={TOP} y2={BOTTOM} stroke={MUTED} strokeWidth="1.5"/>
      <circle cx={x(reading.units)} cy={y(value(reading))} r="5" fill={SALES} stroke="#ffffff" strokeWidth="2"/>
      {!profitView && <circle cx={x(reading.units)} cy={y(reading.cost)} r="5" fill={COST} stroke="#ffffff" strokeWidth="2"/>}</g>}
    {areaLabels.map(([text, units, fill]) => { const point = r.at(units), top = y(value(point)), bottom = y(base(point)); return Math.abs(top - bottom) > 26 && <Text key={text} x={x(units)} y={(top + bottom) / 2 + 5} fill={fill} weight={700} anchor={text === 'Loss' ? 'start' : 'end'}>{text}</Text>; })}
    {crossing && <Text x={cx + (labelLeft ? -14 : 14)} y={cy + (labelLeft ? -16 : 24)} size={15} weight={700} anchor={labelLeft ? 'end' : 'start'} halo>{`Break-even: ${unitText(r.units)}`}</Text>}
  </svg>;
});

const fileName = title => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'break-even-chart';
function save(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), {href: url, download: name});
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
// The reading line is only for the screen, so downloads leave it out.
function svgSource(node) {
  const copy = node.cloneNode(true);
  copy.querySelector('[data-reading]')?.remove();
  return new XMLSerializer().serializeToString(copy);
}

export default function BreakEvenChart({r}) {
  const svg = useRef(null);
  const [picked, setPicked] = useState(null);
  const [status, setStatus] = useState('');
  const step = r.maxUnits > 20 ? 1 : 0.01;
  const units = Math.min(r.maxUnits, Math.round((picked ?? Math.min(r.expected, r.maxUnits)) / step) * step);
  const reading = r.at(units);
  const name = fileName(r.title);
  const download = async kind => {
    try {
      if (kind === 'csv') save(new Blob(['\ufeff' + chartCsv(r)], {type:'text/csv;charset=utf-8'}), `${name}.csv`);
      else {
        const blob = new Blob([svgSource(svg.current)], {type:'image/svg+xml;charset=utf-8'});
        if (kind === 'svg') save(blob, `${name}.svg`);
        else {
          const url = URL.createObjectURL(blob), image = new Image();
          image.src = url; await image.decode();
          const canvas = Object.assign(document.createElement('canvas'), {width: W * 3, height: H * 3});
          canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          save(await new Promise((done, fail) => canvas.toBlob(png => png ? done(png) : fail(new Error('no image')), 'image/png')), `${name}.png`);
        }
      }
      setStatus(`${kind.toUpperCase()} file saved.`);
    } catch { setStatus('The file could not be saved in this browser. Try the SVG or CSV button.'); }
  };
  return <div className="break-even-chart">
    <ChartSvg ref={svg} r={r} reading={reading} onPoint={setPicked}/>
    <label className="tool-field" htmlFor="bc-read"><span>Read the chart at any point</span>
      <input id="bc-read" type="range" min="0" max={r.maxUnits} step={step} value={units} onChange={event => setPicked(Number(event.target.value))}/>
    </label>
    <p className="profit-tool-note" aria-live="polite">At <strong>{unitText(units)} {r.unitName}</strong>: sales {cash(reading.sales, r.currency)}, total cost {cash(reading.cost, r.currency)}, {reading.profit < -0.004 ? <>loss <strong>{cash(-reading.profit, r.currency)}</strong></> : <>profit <strong>{cash(reading.profit, r.currency)}</strong></>}.</p>
    <div className="chart-downloads"><button type="button" onClick={() => download('png')}>Download PNG image</button><button type="button" onClick={() => download('svg')}>Download SVG</button><button type="button" onClick={() => download('csv')}>Download CSV for Excel</button></div>
    <p role="status">{status}</p>
  </div>;
}
