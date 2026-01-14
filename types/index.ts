// Business Profile Types
export interface Business {
  id: string;
  name: string;
  industry: string;
  revenue: number;
  employees: number;
  founded: number;
  headquarters: string;
  description: string;
}

export interface BusinessAsset {
  id: string;
  name: string;
  type: 'property' | 'equipment' | 'inventory' | 'intellectual_property' | 'vehicle_fleet';
  value: number;
  location: string;
  riskZone?: string;
}

export interface SupplyChainDependency {
  id: string;
  supplier: string;
  category: string;
  country: string;
  percentOfCOGS: number;
  singleSource: boolean;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

export interface CustomerConcentration {
  id: string;
  segment: string;
  percentOfRevenue: number;
  geography: string;
}

export interface BusinessProfile {
  business: Business;
  assets: BusinessAsset[];
  supplyChain: SupplyChainDependency[];
  customers: CustomerConcentration[];
  existingInsurance: ExistingPolicy[];
  totalAssetValue: number;
  annualRevenue: number;
}

export interface ExistingPolicy {
  id: string;
  type: string;
  provider: string;
  premium: number;
  coverage: number;
  expiryDate: string;
}

// Exposure Types
export interface Exposure {
  id: string;
  category: 'geographic' | 'geopolitical' | 'regulatory' | 'economic' | 'operational';
  name: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  severityScore: number;
  potentialLoss: number;
  affectedRevenue: number;
  affectedAssets: string[];
  situations: Situation[];
}

// Situation Types (Clustered Markets)
export interface Situation {
  id: string;
  name: string;
  shortName: string;
  description: string;
  category: 'geographic' | 'geopolitical' | 'regulatory' | 'economic' | 'operational';
  markets: Market[];
  exposureScore: number;
  businessImpact: string;
  relatedNews: NewsArticle[];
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
  businessImpact: {
    direction: 'positive' | 'negative' | 'mixed';
    magnitude: 'low' | 'medium' | 'high';
    explanation: string;
    estimatedLoss: { yes: number; no: number };
    affectedOperations: string[];
  };
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  summary: string;
  url: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

// Parametric Contract Types
export interface ParametricContract {
  id: string;
  situationId: string;
  marketId: string;
  triggerEvent: string;
  position: 'YES' | 'NO';
  notional: number;
  premium: number;
  currentPrice: number;
  entryPrice: number;
  pnl: number;
  status: 'active' | 'settled' | 'expired';
  settlementDate: string;
}

export interface HedgeBundle {
  id: string;
  name: string;
  contracts: ParametricContract[];
  totalNotional: number;
  totalPremium: number;
  totalPnL: number;
  coverageScore: number;
  createdAt: string;
}

// Impact Analysis Types
export interface ImpactScenario {
  event: string;
  probability: number;
  revenueLoss: { min: number; max: number };
  propertyDamage: { min: number; max: number };
  operationalDowntime: string;
  recommendedHedge: number;
}

// Distribution Types
export interface Distribution {
  type: 'lognormal' | 'normal' | 'discrete';
  mean: number;
  stdDev: number;
  points?: { x: number; y: number }[];
}
