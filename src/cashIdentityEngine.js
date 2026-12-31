// Cash flow identity: from assets = to creditors + to stockholders. Figures from the guide's example.
export const cashIdentityExample = {ebit:'160000', depreciation:'40000', taxes:'29400', assetsStart:'400000', assetsEnd:'450000', capitalStart:'120000', capitalEnd:'150600', interest:'20000', debtStart:'250000', debtEnd:'255000', dividends:'45000', stockStart:'150000', stockEnd:'160000'};
export function cashIdentity(input) {
  const v = Object.fromEntries(Object.keys(cashIdentityExample).map(key => [key, input[key] === '' || input[key] == null ? NaN : Number(input[key])]));
  if (Object.values(v).some(value => !Number.isFinite(value))) return {error: 'Fill in every box. Enter 0 if a line does not apply.'};
  const operating = v.ebit + v.depreciation - v.taxes;
  const spending = v.assetsEnd - v.assetsStart + v.depreciation;
  const working = v.capitalEnd - v.capitalStart;
  const fromAssets = operating - spending - working;
  const toCreditors = v.interest - (v.debtEnd - v.debtStart);
  const toStockholders = v.dividends - (v.stockEnd - v.stockStart);
  const gap = fromAssets - toCreditors - toStockholders;
  return {operating, spending, working, fromAssets, toCreditors, toStockholders, gap, matches: Math.abs(gap) < 0.005};
}
