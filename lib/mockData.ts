import { BusinessProfile, Exposure, Situation, Market, ParametricContract, HedgeBundle } from '@/types';

// Demo Business: Beachfront Properties LLC (Miami Hotel Chain)
export const businessProfile: BusinessProfile = {
  business: {
    id: 'beachfront-properties',
    name: 'Beachfront Properties LLC',
    industry: 'Hospitality',
    revenue: 12400000,
    employees: 45,
    founded: 2015,
    headquarters: 'Miami Beach, FL',
    description: 'Boutique hotel chain operating three oceanfront properties in South Florida'
  },
  assets: [
    {
      id: 'property-1',
      name: 'Ocean Drive Hotel',
      type: 'property',
      value: 8200000,
      location: 'Miami Beach, FL',
      riskZone: 'Hurricane Zone A'
    },
    {
      id: 'property-2',
      name: 'Surfside Suites',
      type: 'property',
      value: 5400000,
      location: 'Surfside, FL',
      riskZone: 'Hurricane Zone A'
    },
    {
      id: 'property-3',
      name: 'Coral Gables Inn',
      type: 'property',
      value: 4800000,
      location: 'Coral Gables, FL',
      riskZone: 'Hurricane Zone B'
    },
    {
      id: 'equipment-1',
      name: 'Hotel Equipment & Furnishings',
      type: 'equipment',
      value: 1200000,
      location: 'All Properties'
    },
    {
      id: 'vehicles-1',
      name: 'Guest Shuttle Fleet',
      type: 'vehicle_fleet',
      value: 180000,
      location: 'Miami Beach, FL'
    }
  ],
  supplyChain: [
    {
      id: 'supplier-1',
      supplier: 'Sysco Food Services',
      category: 'Food & Beverage',
      country: 'USA',
      percentOfCOGS: 28,
      singleSource: false,
      riskLevel: 'low'
    },
    {
      id: 'supplier-2',
      supplier: 'Tropical Linens Co',
      category: 'Linens & Supplies',
      country: 'USA',
      percentOfCOGS: 12,
      singleSource: true,
      riskLevel: 'medium'
    },
    {
      id: 'supplier-3',
      supplier: 'Caribbean Imports',
      category: 'Specialty Items',
      country: 'Dominican Republic',
      percentOfCOGS: 8,
      singleSource: false,
      riskLevel: 'medium'
    }
  ],
  customers: [
    {
      id: 'segment-1',
      segment: 'Leisure Travelers (Domestic)',
      percentOfRevenue: 52,
      geography: 'Northeast US'
    },
    {
      id: 'segment-2',
      segment: 'International Tourists',
      percentOfRevenue: 28,
      geography: 'Latin America & Europe'
    },
    {
      id: 'segment-3',
      segment: 'Business Travelers',
      percentOfRevenue: 12,
      geography: 'National'
    },
    {
      id: 'segment-4',
      segment: 'Event Bookings',
      percentOfRevenue: 8,
      geography: 'Regional'
    }
  ],
  existingInsurance: [
    {
      id: 'policy-1',
      type: 'Property Insurance',
      provider: 'Citizens Property Insurance',
      premium: 145000,
      coverage: 18000000,
      expiryDate: '2026-06-30'
    },
    {
      id: 'policy-2',
      type: 'Business Interruption',
      provider: 'Hartford',
      premium: 38000,
      coverage: 2400000,
      expiryDate: '2026-06-30'
    }
  ],
  totalAssetValue: 19780000,
  annualRevenue: 12400000
};

// Business Exposures
export const exposures: Exposure[] = [
  {
    id: 'exp-hurricane',
    category: 'geographic',
    name: 'Hurricane Risk',
    description: '100% of properties located in South Florida hurricane zones. Peak season (Nov-Apr) generates 65% of annual revenue.',
    severity: 'critical',
    severityScore: 94,
    potentialLoss: 4200000,
    affectedRevenue: 8060000,
    affectedAssets: ['property-1', 'property-2', 'property-3'],
    situations: []
  },
  {
    id: 'exp-tourism',
    category: 'economic',
    name: 'Tourism Demand',
    description: 'Revenue highly sensitive to consumer discretionary spending, airfare prices, and overall tourism trends.',
    severity: 'high',
    severityScore: 78,
    potentialLoss: 1800000,
    affectedRevenue: 9920000,
    affectedAssets: [],
    situations: []
  },
  {
    id: 'exp-labor',
    category: 'operational',
    name: 'Labor Market',
    description: 'Hospitality worker shortages in Miami market. Minimum wage legislation could significantly impact operating costs.',
    severity: 'medium',
    severityScore: 62,
    potentialLoss: 620000,
    affectedRevenue: 0,
    affectedAssets: [],
    situations: []
  },
  {
    id: 'exp-rates',
    category: 'economic',
    name: 'Interest Rate Exposure',
    description: 'Variable rate debt on properties. Higher rates impact both financing costs and consumer travel spending.',
    severity: 'medium',
    severityScore: 54,
    potentialLoss: 380000,
    affectedRevenue: 2480000,
    affectedAssets: ['property-1', 'property-2', 'property-3'],
    situations: []
  },
  {
    id: 'exp-regulatory',
    category: 'regulatory',
    name: 'Short-Term Rental Regulation',
    description: 'Miami Beach has strict vacation rental regulations. Changes could impact competitive landscape.',
    severity: 'low',
    severityScore: 38,
    potentialLoss: 240000,
    affectedRevenue: 1240000,
    affectedAssets: [],
    situations: []
  }
];

// Situations (Clustered Prediction Markets)
export const situations: Situation[] = [
  {
    id: 'sit-hurricane',
    name: 'Atlantic Hurricane Season 2026',
    shortName: 'Hurricane Season',
    description: 'Prediction markets for Atlantic hurricane activity and Florida landfall probability.',
    category: 'geographic',
    exposureScore: 94,
    businessImpact: 'Direct property damage, business interruption during peak season, and potential revenue loss of $800K-$1.2M per major storm event.',
    markets: [
      {
        id: 'mkt-cat3-fl',
        question: 'Category 3+ hurricane makes Florida landfall in 2026?',
        description: 'Resolves YES if a Category 3, 4, or 5 hurricane makes landfall anywhere in Florida during the 2026 season.',
        probability: 0.4823,
        volume: 8934521,
        outcomes: [
          { name: 'Yes', probability: 0.4823, price: 0.4823 },
          { name: 'No', probability: 0.5177, price: 0.5177 }
        ],
        endDate: '2026-11-30',
        polymarketUrl: 'https://polymarket.com/event/florida-hurricane-2026',
        category: 'Weather',
        businessImpact: {
          direction: 'negative',
          magnitude: 'high',
          explanation: 'Direct landfall would cause property damage ($300K-$800K), business interruption (14-30 days), and peak season revenue loss. Insurance deductible is $180K per property.',
          estimatedLoss: { yes: 1200000, no: 0 },
          affectedOperations: ['All properties', 'Guest services', 'Event bookings']
        }
      },
      {
        id: 'mkt-miami-direct',
        question: 'Hurricane makes direct Miami-Dade landfall in 2026?',
        description: 'Resolves YES if eye of any hurricane passes through Miami-Dade County.',
        probability: 0.1834,
        volume: 4523891,
        outcomes: [
          { name: 'Yes', probability: 0.1834, price: 0.1834 },
          { name: 'No', probability: 0.8166, price: 0.8166 }
        ],
        endDate: '2026-11-30',
        polymarketUrl: 'https://polymarket.com/event/miami-hurricane-2026',
        category: 'Weather',
        businessImpact: {
          direction: 'negative',
          magnitude: 'high',
          explanation: 'Direct Miami hit would be catastrophic. All three properties affected, potential 60+ day closure, structural damage risk.',
          estimatedLoss: { yes: 3800000, no: 0 },
          affectedOperations: ['Ocean Drive Hotel', 'Surfside Suites', 'All operations']
        }
      },
      {
        id: 'mkt-above-avg-season',
        question: 'Above-average Atlantic hurricane season in 2026?',
        description: 'Resolves YES if named storms exceed the 30-year average (14 named storms).',
        probability: 0.6234,
        volume: 3234567,
        outcomes: [
          { name: 'Yes', probability: 0.6234, price: 0.6234 },
          { name: 'No', probability: 0.3766, price: 0.3766 }
        ],
        endDate: '2026-11-30',
        polymarketUrl: 'https://polymarket.com/event/hurricane-season-activity',
        category: 'Weather',
        businessImpact: {
          direction: 'negative',
          magnitude: 'medium',
          explanation: 'Above-average season increases landfall probability and may affect tourism bookings even without direct impact. Travel insurance costs rise.',
          estimatedLoss: { yes: 320000, no: 0 },
          affectedOperations: ['Booking revenue', 'Insurance costs']
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-1',
        title: 'NOAA Predicts Active 2026 Hurricane Season',
        source: 'Weather Channel',
        publishedAt: '2026-01-08',
        summary: 'La Niña conditions and warm Atlantic waters expected to fuel above-average storm activity.',
        url: '#',
        sentiment: 'negative'
      },
      {
        id: 'news-2',
        title: 'Florida Property Insurance Crisis Deepens',
        source: 'Miami Herald',
        publishedAt: '2026-01-06',
        summary: 'Insurers exit Florida market citing hurricane risk; remaining carriers raise rates 25-40%.',
        url: '#',
        sentiment: 'negative'
      }
    ]
  },
  {
    id: 'sit-tourism',
    name: 'Florida Tourism Demand',
    shortName: 'Tourism Demand',
    description: 'Economic indicators affecting travel and hospitality demand in South Florida.',
    category: 'economic',
    exposureScore: 78,
    businessImpact: 'Occupancy rates directly tied to consumer confidence, airfare costs, and discretionary spending patterns.',
    markets: [
      {
        id: 'mkt-recession',
        question: 'US enters recession (2 consecutive GDP decline quarters) by end of 2026?',
        description: 'Resolves YES if NBER declares recession or 2 consecutive quarters of negative GDP growth.',
        probability: 0.2834,
        volume: 12345678,
        outcomes: [
          { name: 'Yes', probability: 0.2834, price: 0.2834 },
          { name: 'No', probability: 0.7166, price: 0.7166 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/us-recession-2026',
        category: 'Economics',
        businessImpact: {
          direction: 'negative',
          magnitude: 'high',
          explanation: 'Recession would crush leisure travel demand. Historically, Miami hotels see 25-35% RevPAR decline in recessions.',
          estimatedLoss: { yes: 1800000, no: 0 },
          affectedOperations: ['Occupancy rates', 'ADR pricing', 'Event bookings']
        }
      },
      {
        id: 'mkt-consumer-confidence',
        question: 'Consumer confidence index below 90 for 2+ consecutive months in 2026?',
        description: 'Resolves YES if University of Michigan Consumer Sentiment falls below 90 for two or more consecutive months.',
        probability: 0.3523,
        volume: 5678234,
        outcomes: [
          { name: 'Yes', probability: 0.3523, price: 0.3523 },
          { name: 'No', probability: 0.6477, price: 0.6477 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/consumer-confidence',
        category: 'Economics',
        businessImpact: {
          direction: 'negative',
          magnitude: 'medium',
          explanation: 'Low confidence correlates with reduced discretionary travel. Expect 10-15% booking decline in affected periods.',
          estimatedLoss: { yes: 450000, no: 0 },
          affectedOperations: ['Leisure bookings', 'Length of stay']
        }
      },
      {
        id: 'mkt-airfare',
        question: 'Average domestic airfare exceeds $400 round-trip in Q1 2026?',
        description: 'Resolves YES if DOT reports average domestic round-trip fare above $400 for Q1.',
        probability: 0.4187,
        volume: 2345678,
        outcomes: [
          { name: 'Yes', probability: 0.4187, price: 0.4187 },
          { name: 'No', probability: 0.5813, price: 0.5813 }
        ],
        endDate: '2026-04-30',
        polymarketUrl: 'https://polymarket.com/event/airfare-prices',
        category: 'Economics',
        businessImpact: {
          direction: 'negative',
          magnitude: 'medium',
          explanation: 'High airfare reduces Miami visitor volume, particularly from Northeast markets (52% of customers).',
          estimatedLoss: { yes: 380000, no: 0 },
          affectedOperations: ['Domestic leisure segment', 'Peak season bookings']
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-3',
        title: 'Airlines Project Strong 2026 Summer Travel Demand',
        source: 'Reuters',
        publishedAt: '2026-01-09',
        summary: 'Major carriers expect record passenger volumes despite elevated fuel costs.',
        url: '#',
        sentiment: 'positive'
      }
    ]
  },
  {
    id: 'sit-labor',
    name: 'Hospitality Labor Market',
    shortName: 'Labor Market',
    description: 'Labor availability and wage pressures in the South Florida hospitality sector.',
    category: 'operational',
    exposureScore: 62,
    businessImpact: 'Labor costs represent 38% of operating expenses. Shortages impact service quality and capacity.',
    markets: [
      {
        id: 'mkt-min-wage',
        question: 'Florida minimum wage increases to $15/hour before Sept 2026?',
        description: 'FL minimum wage is scheduled to reach $15/hour by Sept 2026. Resolves YES if implemented on schedule.',
        probability: 0.8734,
        volume: 1234567,
        outcomes: [
          { name: 'Yes', probability: 0.8734, price: 0.8734 },
          { name: 'No', probability: 0.1266, price: 0.1266 }
        ],
        endDate: '2026-09-30',
        polymarketUrl: 'https://polymarket.com/event/florida-minimum-wage',
        category: 'Labor',
        businessImpact: {
          direction: 'negative',
          magnitude: 'medium',
          explanation: 'Wage increase will add ~$180K to annual labor costs. Some offset through price increases possible.',
          estimatedLoss: { yes: 180000, no: 0 },
          affectedOperations: ['Housekeeping', 'Front desk', 'F&B service']
        }
      },
      {
        id: 'mkt-unemployment',
        question: 'US unemployment rate exceeds 5% in 2026?',
        description: 'Resolves YES if BLS reports monthly unemployment rate above 5% at any point.',
        probability: 0.2456,
        volume: 8765432,
        outcomes: [
          { name: 'Yes', probability: 0.2456, price: 0.2456 },
          { name: 'No', probability: 0.7544, price: 0.7544 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/unemployment-rate',
        category: 'Labor',
        businessImpact: {
          direction: 'mixed',
          magnitude: 'medium',
          explanation: 'Higher unemployment eases labor shortages but signals economic weakness affecting travel demand. Net effect depends on severity.',
          estimatedLoss: { yes: 120000, no: 0 },
          affectedOperations: ['Hiring', 'Wage pressure', 'Consumer demand']
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-4',
        title: 'Miami Hospitality Wages Up 12% Year-over-Year',
        source: 'South Florida Business Journal',
        publishedAt: '2026-01-07',
        summary: 'Hotels and restaurants compete for limited worker pool with signing bonuses and benefits.',
        url: '#',
        sentiment: 'negative'
      }
    ]
  },
  {
    id: 'sit-rates',
    name: 'Interest Rate Environment',
    shortName: 'Interest Rates',
    description: 'Federal Reserve policy and interest rate trajectory affecting financing costs and consumer behavior.',
    category: 'economic',
    exposureScore: 54,
    businessImpact: 'Variable rate debt on properties totals $8.2M. Each 100bp increase adds ~$82K in annual interest expense.',
    markets: [
      {
        id: 'mkt-fed-rate',
        question: 'Fed funds rate at or below 4.0% by June 2026?',
        description: 'Resolves YES if effective federal funds rate is at or below 4.0% on June 30, 2026.',
        probability: 0.4234,
        volume: 15678234,
        outcomes: [
          { name: 'Yes', probability: 0.4234, price: 0.4234 },
          { name: 'No', probability: 0.5766, price: 0.5766 }
        ],
        endDate: '2026-06-30',
        polymarketUrl: 'https://polymarket.com/event/fed-rate-june',
        category: 'Economics',
        businessImpact: {
          direction: 'positive',
          magnitude: 'medium',
          explanation: 'Lower rates reduce financing costs and stimulate travel spending. Each 50bp cut saves ~$41K annually and boosts demand.',
          estimatedLoss: { yes: -85000, no: 85000 },
          affectedOperations: ['Debt service', 'Consumer demand', 'Property valuations']
        }
      },
      {
        id: 'mkt-fed-hike',
        question: 'Fed raises rates in 2026?',
        description: 'Resolves YES if FOMC increases target rate at any 2026 meeting.',
        probability: 0.1823,
        volume: 9876543,
        outcomes: [
          { name: 'Yes', probability: 0.1823, price: 0.1823 },
          { name: 'No', probability: 0.8177, price: 0.8177 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/fed-hike-2026',
        category: 'Economics',
        businessImpact: {
          direction: 'negative',
          magnitude: 'high',
          explanation: 'Rate hike would signal inflation concerns, increase debt costs, and dampen consumer spending on travel.',
          estimatedLoss: { yes: 280000, no: 0 },
          affectedOperations: ['Financing costs', 'Consumer demand', 'Refinancing plans']
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-5',
        title: 'Fed Signals Patience on Rate Cuts',
        source: 'Wall Street Journal',
        publishedAt: '2026-01-08',
        summary: 'Powell emphasizes data dependency, markets price in slower pace of easing.',
        url: '#',
        sentiment: 'neutral'
      }
    ]
  }
];

// Active Hedge Positions
export const activeHedges: ParametricContract[] = [
  {
    id: 'hedge-1',
    situationId: 'sit-hurricane',
    marketId: 'mkt-cat3-fl',
    triggerEvent: 'Category 3+ hurricane makes Florida landfall',
    position: 'YES',
    notional: 500000,
    premium: 241150,
    currentPrice: 0.4823,
    entryPrice: 0.4523,
    pnl: 15000,
    status: 'active',
    settlementDate: '2026-11-30'
  },
  {
    id: 'hedge-2',
    situationId: 'sit-tourism',
    marketId: 'mkt-recession',
    triggerEvent: 'US enters recession in 2026',
    position: 'YES',
    notional: 200000,
    premium: 56680,
    currentPrice: 0.2834,
    entryPrice: 0.2634,
    pnl: 4000,
    status: 'active',
    settlementDate: '2026-12-31'
  }
];

// Recommended Hedge Bundle
export const recommendedBundle: HedgeBundle = {
  id: 'bundle-1',
  name: 'Comprehensive Risk Protection',
  contracts: [
    {
      id: 'rec-1',
      situationId: 'sit-hurricane',
      marketId: 'mkt-cat3-fl',
      triggerEvent: 'Cat 3+ FL landfall',
      position: 'YES',
      notional: 600000,
      premium: 289380,
      currentPrice: 0.4823,
      entryPrice: 0.4823,
      pnl: 0,
      status: 'active',
      settlementDate: '2026-11-30'
    },
    {
      id: 'rec-2',
      situationId: 'sit-tourism',
      marketId: 'mkt-recession',
      triggerEvent: 'US recession 2026',
      position: 'YES',
      notional: 250000,
      premium: 70850,
      currentPrice: 0.2834,
      entryPrice: 0.2834,
      pnl: 0,
      status: 'active',
      settlementDate: '2026-12-31'
    },
    {
      id: 'rec-3',
      situationId: 'sit-tourism',
      marketId: 'mkt-airfare',
      triggerEvent: 'Airfare >$400',
      position: 'YES',
      notional: 150000,
      premium: 62805,
      currentPrice: 0.4187,
      entryPrice: 0.4187,
      pnl: 0,
      status: 'active',
      settlementDate: '2026-04-30'
    },
    {
      id: 'rec-4',
      situationId: 'sit-labor',
      marketId: 'mkt-min-wage',
      triggerEvent: 'FL min wage $15',
      position: 'YES',
      notional: 100000,
      premium: 87340,
      currentPrice: 0.8734,
      entryPrice: 0.8734,
      pnl: 0,
      status: 'active',
      settlementDate: '2026-09-30'
    }
  ],
  totalNotional: 1100000,
  totalPremium: 510375,
  totalPnL: 0,
  coverageScore: 76,
  createdAt: '2026-01-10'
};

// Helper function to get situation by ID
export function getSituationById(id: string): Situation | undefined {
  return situations.find(s => s.id === id);
}

// Helper function to get most liquid market
export function getMostLiquidMarket(situation: Situation): Market {
  return situation.markets.reduce((max, market) => 
    market.volume > max.volume ? market : max
  );
}

// Generate historical bundle performance
export function generateBundleHistory(hedgeWeight: number = 0.15): {
  date: string;
  business: number;
  bundle: number;
  hedged: number;
}[] {
  const data: { date: string; business: number; bundle: number; hedged: number }[] = [];
  
  let businessLevel = 100;
  let bundleLevel = 100;
  
  const today = new Date();
  const businessVol = 0.008;
  const bundleVol = 0.012;
  const beta = -0.55;
  const businessDrift = 0.0002;
  const bundleDrift = 0.00005;
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const businessShock = (Math.random() - 0.5) * 2;
    const idiosyncraticShock = (Math.random() - 0.5) * 2;
    
    const businessReturn = businessDrift + businessShock * businessVol;
    const bundleReturn = bundleDrift + beta * businessShock * bundleVol + idiosyncraticShock * bundleVol * 0.5;
    
    businessLevel = businessLevel * (1 + businessReturn);
    bundleLevel = bundleLevel * (1 + bundleReturn);
    
    const hedgedLevel = (1 - hedgeWeight) * businessLevel + hedgeWeight * bundleLevel;
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      business: parseFloat(businessLevel.toFixed(2)),
      bundle: parseFloat(bundleLevel.toFixed(2)),
      hedged: parseFloat(hedgedLevel.toFixed(2))
    });
  }
  
  return data;
}
