// Lawn area engine (January 1, 2027). Pure functions: shapes in, square feet out.
export const SQFT_PER_ACRE = 43560;
export const lawnUnits = {ft:{label:'Feet', factor:1}, yd:{label:'Yards', factor:3}, m:{label:'Meters', factor:1 / 0.3048}};
// Each shape lists its two or three measurements.
export const lawnShapes = {
  rectangle:{label:'Rectangle or square', sides:['Length', 'Width'], area:(a, b) => a * b},
  triangle:{label:'Triangle', sides:['Base', 'Height'], area:(a, b) => a * b / 2},
  circle:{label:'Circle', sides:['Distance across'], area:a => Math.PI * a * a / 4},
  half:{label:'Half circle', sides:['Distance across'], area:a => Math.PI * a * a / 8},
  oval:{label:'Oval', sides:['Length', 'Width'], area:(a, b) => Math.PI * a * b / 4},
  trapezoid:{label:'Uneven lot (front and back differ)', sides:['Front width', 'Back width', 'Depth'], area:(a, b, c) => (a + b) / 2 * c},
  curved:{label:'Curved edge', sides:['Space between lines'], list:true},
};
const num = value => value === '' || value === null || value === undefined ? NaN : Number(value);
const row = (shape, a = '', b = '', c = '', list = '') => ({shape, a, b, c, list});
export const LAWN_ROWS = 8;
const fill = rows => [...rows, ...Array.from({length: LAWN_ROWS - rows.length}, () => row('rectangle'))];
// Filled rows plus one empty row, so the form stays short.
export const visibleRows = rows => Math.min(rows.length, rows.findLastIndex(item => item.a || item.b || item.c || item.list || item.shape !== 'rectangle') + 2);
export const lawnDefaults = {
  unit:'ft',
  add:fill([row('rectangle', '120', '60')]),
  remove:fill([row('rectangle', '40', '35'), row('rectangle', '40', '20'), row('rectangle', '15', '12')]),
  seedRate:'8', nitrogen:'1', bagNitrogen:'32', deck:'21', speed:'3',
};

export function shapeArea(item, factor = 1) {
  const shape = lawnShapes[item.shape] || lawnShapes.rectangle;
  if (shape.list) {
    const widths = String(item.list || '').split(/[\s,;]+/).filter(Boolean).map(Number), space = num(item.a);
    if (!widths.length && Number.isNaN(space)) return 0;
    if (!widths.length || !(space > 0) || widths.some(value => !Number.isFinite(value) || value < 0)) return null;
    return widths.reduce((sum, value) => sum + value, 0) * space * factor * factor;
  }
  const raw = [item.a, item.b, item.c].slice(0, shape.sides.length), values = raw.map(num);
  if (raw.every(value => value === '' || value === null || value === undefined)) return 0;
  if (values.some(value => !Number.isFinite(value) || value < 0)) return null;
  return shape.area(...values.map(value => value * factor));
}

export function lawnArea(input) {
  const factor = (lawnUnits[input.unit] || lawnUnits.ft).factor;
  const add = input.add.map(item => shapeArea(item, factor)), remove = input.remove.map(item => shapeArea(item, factor));
  if ([...add, ...remove].includes(null)) return {error:'One shape has a missing or negative number. Fill in every box for it, or clear them all.'};
  const sum = list => list.reduce((total, value) => total + value, 0), gross = sum(add), removed = sum(remove), area = gross - removed;
  if (gross <= 0) return {error:'Enter the size of at least one part of the lawn.'};
  if (area <= 0) return {error:'The parts you take out are bigger than the lawn. Check your numbers.'};
  const [seedRate, nitrogen, bagNitrogen, deck, speed] = ['seedRate', 'nitrogen', 'bagNitrogen', 'deck', 'speed'].map(key => num(input[key]));
  if (![seedRate, nitrogen].every(value => value >= 0) || ![bagNitrogen, deck, speed].every(value => value > 0) || bagNitrogen > 100) return {error:'Check the seed, fertilizer and mower boxes. Use numbers above zero.'};
  const thousands = area / 1000;
  return {
    add, remove, gross, removed, area, acres: area / SQFT_PER_ACRE, yards: area / 9, meters: area * 0.3048 ** 2,
    seed: thousands * seedRate, fertilizer: thousands * nitrogen / (bagNitrogen / 100),
    // 80% of the full deck width and speed, for overlap and turns.
    mowMinutes: area / (deck / 12 * speed * 5280 * 0.8) * 60,
  };
}
