// Portfolio Types - Financial Assets Only
export interface Asset {
  id: string;
  name: string;
  ticker: string;
  type: 'stock' | 'bond';
  value: number;
  shares?: number;
  costBasis?: number;
  change24h: number;
  beta: {
    SPX: number;
    NDQ: number;
    RUT: number;
  };
}

// Life Assets - Non-financial exposures
export interface LifeAsset {
  id: string;
  name: string;
  type: 'real_estate' | 'crypto' | 'education' | 'health' | 'vehicle' | 'business';
  value: number;
  description: string;
  riskFactors: string[];
}

export interface Liability {
  id: string;
  name: string;
  type: 'student_loan' | 'medical' | 'mortgage' | 'auto_loan';
  amount: number;
  interestRate: number;
  monthlyPayment?: number;
}

export interface Portfolio {
  owner: string;
  // Financial portfolio
  portfolioValue: number;
  assets: Asset[];
  expectedReturn: number;
  volatility: number;
  // Life assets
  lifeAssetsValue: number;
  lifeAssets: LifeAsset[];
  liabilities: Liability[];
  // Totals
  netWorth: number;
}

// Market Types
export interface Outcome {
  name: string;
  probability: number;
  price: number;
}

export interface Market {
  id: string;
  question: string;
  description: string;
  probability: number;
  volume: number;
  outcomes: Outcome[];
  endDate: string;
  polymarketUrl: string;
  category: string;
  portfolioImpact: {
    direction: 'positive' | 'negative' | 'mixed';
    magnitude: 'low' | 'medium' | 'high';
    explanation: string;
    affectedHoldings: string[];
    estimatedImpact: { yes: number; no: number };
  };
}

// Situation Types
export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  summary: string;
  url: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface Situation {
  id: string;
  name: string;
  shortName: string;
  description: string;
  markets: Market[];
  exposureScore: number;
  exposureExplanation: string;
  relatedNews: NewsArticle[];
  impactDirection: 'positive' | 'negative' | 'mixed';
  affectedAssets: string[];
  exposureType: 'portfolio' | 'life'; // Which type of exposure this affects
}

// Impact Market Types
export interface ImpactMarket {
  id: string;
  underlyingMarketId: string;
  underlyingQuestion: string;
  condition: 'YES' | 'NO';
  index: 'SPX' | 'NDQ' | 'RUT';
  currentPrice: number;
  spotPrice: number;
  impliedChange: number;
  expiryDate: string;
  volume: number;
}

// Hedging Types
export interface HedgePosition {
  marketId: string;
  situationId: string;
  direction: 'long' | 'short';
  size: number;
  price: number;
  condition: 'YES' | 'NO';
}

export interface SituationHedge {
  situationId: string;
  situationName: string;
  positions: HedgePosition[];
  protectionLevel: number;
  hedgeValue: number;
  varianceReduction: number;
}

export interface HedgeBundle {
  situations: SituationHedge[];
  totalHedgeValue: number;
  overallProtection: number;
  baselineVariance: number;
  hedgedVariance: number;
  varianceReductionPercent: number;
}

// Distribution Types
export interface Distribution {
  type: 'lognormal' | 'normal' | 'discrete';
  mean: number;
  stdDev: number;
  points?: { x: number; y: number }[];
}

export interface PnLScenario {
  label: string;
  probability: number;
  pnl: number;
  description: string;
}
