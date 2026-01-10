import { Portfolio, Situation, HedgeBundle, SituationHedge, Distribution } from '@/types';
import { getMostLiquidMarket, generateImpactMarkets } from './mockData';

// Calculate portfolio beta exposure to indices
export function calculatePortfolioBetas(portfolio: Portfolio) {
  let spxBeta = 0;
  let ndqBeta = 0;
  let rutBeta = 0;
  
  portfolio.assets.forEach(asset => {
    const weight = asset.value / portfolio.portfolioValue;
    spxBeta += weight * asset.beta.SPX;
    ndqBeta += weight * asset.beta.NDQ;
    rutBeta += weight * asset.beta.RUT;
  });
  
  return { SPX: spxBeta, NDQ: ndqBeta, RUT: rutBeta };
}

// Generate log-normal distribution points
export function generateLogNormalDistribution(
  mean: number,
  stdDev: number,
  points: number = 100
): { x: number; y: number }[] {
  const mu = Math.log(mean) - (stdDev * stdDev) / 2;
  const sigma = stdDev;
  
  const result: { x: number; y: number }[] = [];
  const minX = mean * 0.7;
  const maxX = mean * 1.3;
  const step = (maxX - minX) / points;
  
  for (let i = 0; i < points; i++) {
    const x = minX + i * step;
    if (x <= 0) continue;
    
    const exponent = -Math.pow(Math.log(x) - mu, 2) / (2 * sigma * sigma);
    const y = (1 / (x * sigma * Math.sqrt(2 * Math.PI))) * Math.exp(exponent);
    
    result.push({ x, y });
  }
  
  return result;
}

// Calculate PnL distribution for portfolio
export function calculatePnLDistribution(
  portfolio: Portfolio,
  hedgeLevel: number = 0
): Distribution {
  const baseReturn = portfolio.expectedReturn;
  const baseVolatility = portfolio.volatility;
  
  // Expected return stays the same regardless of hedge/leverage
  // Only variance changes:
  // - Positive hedgeLevel (protection): reduces variance
  // - Negative hedgeLevel (leverage): increases variance (fatter tails)
  let adjustedVolatility: number;
  
  if (hedgeLevel >= 0) {
    // Protection: reduce volatility up to 70%
    adjustedVolatility = baseVolatility * (1 - hedgeLevel * 0.7);
  } else {
    // Leverage: increase volatility (fatter tails)
    adjustedVolatility = baseVolatility * (1 + Math.abs(hedgeLevel) * 0.8);
  }
  
  return {
    type: 'lognormal',
    mean: 1 + baseReturn, // Return stays constant
    stdDev: adjustedVolatility,
    points: generateLogNormalDistribution(1 + baseReturn, adjustedVolatility)
  };
}

// Calculate variance reduction from hedge
export function calculateVarianceReduction(
  baseVariance: number,
  hedgeLevel: number
): { hedgedVariance: number; reductionPercent: number } {
  const protection = Math.max(0, hedgeLevel);
  const leverage = Math.max(0, -hedgeLevel);
  
  const hedgedVariance = baseVariance * 
    (1 - protection * 0.7) * 
    (1 + leverage * 0.8);
  
  const reductionPercent = ((baseVariance - hedgedVariance) / baseVariance) * 100;
  
  return { hedgedVariance, reductionPercent };
}

// Generate hedge bundle based on situations and protection level
export function generateHedgeBundle(
  portfolio: Portfolio,
  situations: Situation[],
  overallProtection: number
): HedgeBundle {
  const baseVariance = Math.pow(portfolio.volatility, 2);
  
  const situationHedges: SituationHedge[] = situations.map(situation => {
    const liquidMarket = getMostLiquidMarket(situation);
    const impactMarkets = generateImpactMarkets(liquidMarket, situation.id);
    
    const weight = situation.exposureScore / 100;
    const situationProtection = overallProtection * weight;
    
    const positions = impactMarkets
      .filter(im => im.condition === (situationProtection > 0 ? 'NO' : 'YES'))
      .slice(0, 3)
      .map(im => ({
        marketId: im.id,
        situationId: situation.id,
        direction: situationProtection > 0 ? 'short' as const : 'long' as const,
        size: Math.abs(situationProtection) * weight * 1000,
        price: im.currentPrice,
        condition: im.condition
      }));
    
    return {
      situationId: situation.id,
      situationName: situation.name,
      positions,
      protectionLevel: situationProtection,
      hedgeValue: positions.reduce((sum, p) => sum + p.size * p.price / 1000, 0),
      varianceReduction: weight * Math.abs(overallProtection) * 0.7
    };
  });
  
  const { hedgedVariance, reductionPercent } = calculateVarianceReduction(
    baseVariance,
    overallProtection
  );
  
  return {
    situations: situationHedges,
    totalHedgeValue: situationHedges.reduce((sum, sh) => sum + sh.hedgeValue, 0),
    overallProtection,
    baselineVariance: baseVariance,
    hedgedVariance,
    varianceReductionPercent: reductionPercent
  };
}

// Format currency
export function formatCurrency(value: number, decimals: number = 0): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

// Format percentage
export function formatPercent(value: number, decimals: number = 2): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`;
}

// Format large numbers
export function formatVolume(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(2)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}K`;
  }
  return `$${value}`;
}
