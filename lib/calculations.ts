// Currency formatting
export function formatCurrency(value: number, decimals: number = 0): string {
  if (Math.abs(value) >= 1000000) {
    return `$${(value / 1000000).toFixed(decimals)}M`;
  }
  if (Math.abs(value) >= 1000) {
    return `$${(value / 1000).toFixed(decimals)}K`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  }).format(value);
}

// Percentage formatting
export function formatPercent(value: number, decimals: number = 1): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

// Calculate total exposure from potential losses
export function calculateTotalExposure(exposures: { potentialLoss: number }[]): number {
  return exposures.reduce((sum, e) => sum + e.potentialLoss, 0);
}

// Calculate coverage percentage
export function calculateCoveragePercent(
  hedgeNotional: number, 
  totalExposure: number
): number {
  if (totalExposure === 0) return 0;
  return Math.min(100, (hedgeNotional / totalExposure) * 100);
}

// Calculate optimal hedge allocation based on exposures
export function calculateOptimalHedge(
  exposures: { severity: string; potentialLoss: number }[],
  maxBudget: number
): { hedgeAmount: number; coveragePercent: number } {
  // Weight by severity
  const severityWeights: Record<string, number> = {
    critical: 1.0,
    high: 0.75,
    medium: 0.5,
    low: 0.25
  };

  const weightedExposure = exposures.reduce((sum, e) => {
    const weight = severityWeights[e.severity] || 0.5;
    return sum + e.potentialLoss * weight;
  }, 0);

  const optimalHedge = Math.min(weightedExposure * 0.4, maxBudget);
  const totalExposure = calculateTotalExposure(exposures);
  const coveragePercent = calculateCoveragePercent(optimalHedge, totalExposure);

  return { hedgeAmount: optimalHedge, coveragePercent };
}

// Expected value of a position
export function calculateExpectedValue(
  notional: number,
  probability: number,
  position: 'YES' | 'NO'
): number {
  if (position === 'YES') {
    return notional * probability - notional * (1 - probability) * probability;
  }
  return notional * (1 - probability) - notional * probability * (1 - probability);
}

// Risk-adjusted return
export function calculateSharpeRatio(
  expectedReturn: number,
  volatility: number,
  riskFreeRate: number = 0.05
): number {
  if (volatility === 0) return 0;
  return (expectedReturn - riskFreeRate) / volatility;
}
