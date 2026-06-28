// ─────────────────────────────────────────────────────────────────────────────
// Price Elasticity estimation logic
// Pure function to estimate demand elasticity based on historical sales data.
// ─────────────────────────────────────────────────────────────────────────────

export type HistoricalSale = {
  price: number;
  unitsSold: number;
  period: string;
};

export type ElasticityModel = {
  elasticity: number;
  slope: number;
  intercept: number;
  isReliable: boolean;
};

/**
 * Estimates price elasticity of demand using simple linear regression (OLS).
 * E = (% change in Q) / (% change in P)
 */
export function estimateElasticity(sales: HistoricalSale[]): ElasticityModel {
  if (sales.length < 30) {
    return { elasticity: 0, slope: 0, intercept: 0, isReliable: false };
  }

  let sumPrice = 0;
  let sumUnits = 0;
  
  for (const sale of sales) {
    sumPrice += sale.price;
    sumUnits += sale.unitsSold;
  }
  
  const meanPrice = sumPrice / sales.length;
  const meanUnits = sumUnits / sales.length;

  let num = 0;
  let den = 0;
  
  for (const sale of sales) {
    num += (sale.price - meanPrice) * (sale.unitsSold - meanUnits);
    den += (sale.price - meanPrice) ** 2;
  }

  // If there's basically no price variation, we can't estimate elasticity reliably.
  // Using a small threshold for variance. Variance = den / N
  const priceVariance = den / sales.length;
  if (priceVariance < 0.01) {
    return { elasticity: 0, slope: 0, intercept: 0, isReliable: false };
  }

  const slope = num / den;
  const intercept = meanUnits - slope * meanPrice;
  
  // Point elasticity at the mean: (dQ / dP) * (P / Q)
  const elasticity = slope * (meanPrice / meanUnits);

  return {
    elasticity,
    slope,
    intercept,
    isReliable: true,
  };
}
