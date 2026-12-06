// Hyphens and spaces should not hide an existing calculator from a search.
export function matchesCalculatorSearch(tool, query) {
  const normalize = value => String(value).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  const aliases = tool.mode === 'yoy' ? 'YoY calculator YoY growth calculator' : '';
  return normalize(`${tool.name} ${tool.category} ${tool.intro} ${aliases}`).includes(normalize(query));
}
