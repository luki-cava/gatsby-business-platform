import { Portfolio, Asset, LifeAsset, Liability, Situation, Market, NewsArticle, ImpactMarket } from '@/types';

// Alex Michael's Portfolio - Separated into Financial and Life Assets
export const alexPortfolio: Portfolio = {
  owner: "Alex Michael",
  // Financial Portfolio (Stocks & Bonds only)
  portfolioValue: 162847.23,
  expectedReturn: 0.0847,
  volatility: 0.1723,
  assets: [
    {
      id: 'aapl',
      name: 'Apple Inc.',
      ticker: 'AAPL',
      type: 'stock',
      value: 34782.50,
      shares: 152,
      costBasis: 28450.00,
      change24h: 1.23,
      beta: { SPX: 1.19, NDQ: 1.08, RUT: 0.72 }
    },
    {
      id: 'msft',
      name: 'Microsoft Corp.',
      ticker: 'MSFT',
      type: 'stock',
      value: 28134.80,
      shares: 67,
      costBasis: 22100.00,
      change24h: -0.34,
      beta: { SPX: 1.12, NDQ: 1.04, RUT: 0.61 }
    },
    {
      id: 'nvda',
      name: 'NVIDIA Corp.',
      ticker: 'NVDA',
      type: 'stock',
      value: 24891.25,
      shares: 18,
      costBasis: 14200.00,
      change24h: 2.87,
      beta: { SPX: 1.82, NDQ: 1.58, RUT: 1.24 }
    },
    {
      id: 'cvx',
      name: 'Chevron Corp.',
      ticker: 'CVX',
      type: 'stock',
      value: 17623.40,
      shares: 112,
      costBasis: 15800.00,
      change24h: -1.12,
      beta: { SPX: 0.91, NDQ: 0.48, RUT: 0.79 }
    },
    {
      id: 'xom',
      name: 'Exxon Mobil',
      ticker: 'XOM',
      type: 'stock',
      value: 13847.65,
      shares: 124,
      costBasis: 12100.00,
      change24h: -0.78,
      beta: { SPX: 0.87, NDQ: 0.42, RUT: 0.76 }
    },
    {
      id: 'tlt',
      name: '20+ Year Treasury Bond ETF',
      ticker: 'TLT',
      type: 'bond',
      value: 24892.33,
      shares: 278,
      costBasis: 27500.00,
      change24h: 0.14,
      beta: { SPX: -0.32, NDQ: -0.38, RUT: -0.21 }
    },
    {
      id: 'lqd',
      name: 'Investment Grade Corporate Bond ETF',
      ticker: 'LQD',
      type: 'bond',
      value: 18675.30,
      shares: 168,
      costBasis: 19200.00,
      change24h: 0.08,
      beta: { SPX: 0.18, NDQ: 0.14, RUT: 0.22 }
    }
  ],
  // Life Assets (separate from portfolio)
  lifeAssetsValue: 164734.50,
  lifeAssets: [
    {
      id: 'home-equity',
      name: 'Home Equity (Condo)',
      type: 'real_estate',
      value: 127500.00,
      description: '2BR condo in Austin, TX. Purchased 2022. Current value $385K, mortgage balance $257.5K.',
      riskFactors: ['Interest rates', 'Local housing market', 'Property taxes']
    },
    {
      id: 'btc',
      name: 'Bitcoin Holdings',
      type: 'crypto',
      value: 8234.50,
      description: 'Self-custody via hardware wallet',
      riskFactors: ['Crypto regulation', 'Market volatility', 'Exchange risk']
    },
    {
      id: 'eth',
      name: 'Ethereum Holdings',
      type: 'crypto',
      value: 4125.00,
      description: 'Staked ETH earning ~3.8% APY',
      riskFactors: ['Crypto regulation', 'Protocol risk', 'Slashing risk']
    },
    {
      id: '529-plan',
      name: '529 Education Savings',
      type: 'education',
      value: 12375.00,
      description: 'College savings for future dependents',
      riskFactors: ['Education costs', 'Tax law changes', 'Plan restrictions']
    },
    {
      id: 'vehicle',
      name: '2021 Honda Accord',
      type: 'vehicle',
      value: 12500.00,
      description: 'Current market value, fully owned',
      riskFactors: ['Depreciation', 'Maintenance costs', 'Insurance']
    }
  ],
  liabilities: [
    {
      id: 'student-loan',
      name: 'Federal Student Loans',
      type: 'student_loan',
      amount: 5847.23,
      interestRate: 5.45,
      monthlyPayment: 185.00
    },
    {
      id: 'medical',
      name: 'Outstanding Medical Bills',
      type: 'medical',
      amount: 2134.50,
      interestRate: 0,
      monthlyPayment: 150.00
    }
  ],
  netWorth: 319600.00
};

// Portfolio-focused situations (affect stocks/bonds)
export const portfolioSituations: Situation[] = [
  {
    id: 'fed-policy',
    name: 'Federal Reserve Monetary Policy',
    shortName: 'Fed Policy',
    description: 'Interest rate decisions and quantitative policy directly impact bond values and equity risk premiums.',
    exposureScore: 87.3,
    exposureExplanation: "Your bond holdings (26.8% of portfolio) move inversely with rate expectations. Tech stocks face valuation compression in higher-rate environments. This is your highest-exposure risk factor.",
    impactDirection: 'mixed',
    affectedAssets: ['TLT', 'LQD', 'AAPL', 'MSFT', 'NVDA'],
    exposureType: 'portfolio',
    markets: [
      {
        id: 'fed-1',
        question: 'Fed funds rate at or below 4.0% by June 2026?',
        description: 'Resolves YES if the effective federal funds rate is at or below 4.0% on June 30, 2026.',
        probability: 0.4523,
        volume: 8934521,
        outcomes: [
          { name: 'Yes', probability: 0.4523, price: 0.4523 },
          { name: 'No', probability: 0.5477, price: 0.5477 }
        ],
        endDate: '2026-06-30',
        polymarketUrl: 'https://polymarket.com/event/fed-rate-june',
        category: 'Economics',
        portfolioImpact: {
          direction: 'positive',
          magnitude: 'high',
          explanation: "Lower rates boost your bond holdings (TLT, LQD) by 4-6% through price appreciation. Tech stocks see higher valuations as discount rates fall.",
          affectedHoldings: ['TLT', 'LQD', 'AAPL', 'MSFT', 'NVDA'],
          estimatedImpact: { yes: 3.24, no: -1.18 }
        }
      },
      {
        id: 'fed-2',
        question: 'Will the Fed cut rates at the March 2026 meeting?',
        description: 'Resolves YES if the FOMC announces a rate cut at the March 2026 meeting.',
        probability: 0.3478,
        volume: 5623847,
        outcomes: [
          { name: 'Yes', probability: 0.3478, price: 0.3478 },
          { name: 'No', probability: 0.6522, price: 0.6522 }
        ],
        endDate: '2026-03-20',
        polymarketUrl: 'https://polymarket.com/event/fed-march-cut',
        category: 'Economics',
        portfolioImpact: {
          direction: 'positive',
          magnitude: 'medium',
          explanation: "A March cut signals Fed pivot, triggering rally in rate-sensitive assets. Treasury bonds gain ~2%, growth stocks see 3-5% appreciation.",
          affectedHoldings: ['TLT', 'AAPL', 'MSFT', 'NVDA'],
          estimatedImpact: { yes: 2.13, no: -0.47 }
        }
      },
      {
        id: 'fed-3',
        question: 'Core PCE inflation below 2.5% by Q2 2026?',
        description: 'Resolves YES if Core PCE YoY is below 2.5% for Q2 2026.',
        probability: 0.5187,
        volume: 4234891,
        outcomes: [
          { name: 'Yes', probability: 0.5187, price: 0.5187 },
          { name: 'No', probability: 0.4813, price: 0.4813 }
        ],
        endDate: '2026-07-31',
        polymarketUrl: 'https://polymarket.com/event/core-pce-q2',
        category: 'Economics',
        portfolioImpact: {
          direction: 'positive',
          magnitude: 'medium',
          explanation: "Lower inflation enables Fed cuts and reduces input cost pressures. Your bond holdings benefit from lower rate expectations.",
          affectedHoldings: ['TLT', 'LQD', 'AAPL', 'MSFT'],
          estimatedImpact: { yes: 1.52, no: -0.83 }
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-fed-1',
        title: "Fed Minutes Show Division on Rate Path",
        source: 'WSJ',
        publishedAt: '2026-01-09',
        summary: 'December FOMC minutes reveal split among policymakers on pace of future rate adjustments.',
        url: '#',
        sentiment: 'neutral'
      },
      {
        id: 'news-fed-2',
        title: 'Powell: Data-Dependent Approach Remains',
        source: 'Bloomberg',
        publishedAt: '2026-01-08',
        summary: 'Fed Chair emphasizes patience, suggesting no predetermined path for rates in 2026.',
        url: '#',
        sentiment: 'neutral'
      }
    ]
  },
  {
    id: 'tech-regulation',
    name: 'Big Tech Antitrust & AI Regulation',
    shortName: 'Tech Regulation',
    description: 'Regulatory actions against major tech companies and emerging AI governance frameworks.',
    exposureScore: 82.7,
    exposureExplanation: "Your technology holdings (AAPL, MSFT, NVDA) represent 53.9% of your portfolio and are directly exposed to antitrust and AI regulation.",
    impactDirection: 'negative',
    affectedAssets: ['AAPL', 'MSFT', 'NVDA'],
    exposureType: 'portfolio',
    markets: [
      {
        id: 'tech-1',
        question: 'DOJ files new antitrust action against major tech company in 2026?',
        description: 'Resolves YES if DOJ files new antitrust lawsuit against Apple, Google, Microsoft, Amazon, or Meta.',
        probability: 0.6734,
        volume: 3423891,
        outcomes: [
          { name: 'Yes', probability: 0.6734, price: 0.6734 },
          { name: 'No', probability: 0.3266, price: 0.3266 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/doj-antitrust-2026',
        category: 'Technology',
        portfolioImpact: {
          direction: 'negative',
          magnitude: 'high',
          explanation: "New antitrust action creates significant uncertainty. AAPL and MSFT face 5-10% drawdowns on filing. NVDA impacted through sector selling.",
          affectedHoldings: ['AAPL', 'MSFT', 'NVDA'],
          estimatedImpact: { yes: -2.83, no: 1.24 }
        }
      },
      {
        id: 'tech-2',
        question: 'Federal AI regulation bill passed by Congress in 2026?',
        description: 'Resolves YES if any federal AI regulation legislation is signed into law.',
        probability: 0.3124,
        volume: 2134567,
        outcomes: [
          { name: 'Yes', probability: 0.3124, price: 0.3124 },
          { name: 'No', probability: 0.6876, price: 0.6876 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/ai-regulation-2026',
        category: 'Technology',
        portfolioImpact: {
          direction: 'mixed',
          magnitude: 'medium',
          explanation: "Compliance costs hurt smaller players but could entrench large firms. NVDA faces chip restrictions but benefits from barriers to entry.",
          affectedHoldings: ['NVDA', 'MSFT', 'AAPL'],
          estimatedImpact: { yes: -1.23, no: 0.41 }
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-tech-1',
        title: 'EU Opens Investigation into NVIDIA AI Chip Practices',
        source: 'FT',
        publishedAt: '2026-01-09',
        summary: 'European regulators examining whether CUDA ecosystem creates anti-competitive lock-in.',
        url: '#',
        sentiment: 'negative'
      }
    ]
  },
  {
    id: 'venezuela',
    name: 'U.S.-Venezuela Relations',
    shortName: 'Venezuela',
    description: 'Oil supply disruptions from policy changes could impact energy holdings.',
    exposureScore: 71.4,
    exposureExplanation: "CVX and XOM represent 19.3% of your portfolio. Chevron has active Venezuelan operations under OFAC license.",
    impactDirection: 'mixed',
    affectedAssets: ['CVX', 'XOM'],
    exposureType: 'portfolio',
    markets: [
      {
        id: 'ven-1',
        question: 'U.S. imposes new sanctions on Venezuela by March 2026?',
        description: 'Resolves YES if U.S. Treasury announces new sanctions targeting Venezuelan oil sector.',
        probability: 0.6187,
        volume: 2456723,
        outcomes: [
          { name: 'Yes', probability: 0.6187, price: 0.6187 },
          { name: 'No', probability: 0.3813, price: 0.3813 }
        ],
        endDate: '2026-03-31',
        polymarketUrl: 'https://polymarket.com/event/venezuela-sanctions',
        category: 'Politics',
        portfolioImpact: {
          direction: 'mixed',
          magnitude: 'high',
          explanation: "Sanctions disrupt CVX Venezuelan operations but higher oil prices benefit XOM. Net effect depends on price vs operational impact.",
          affectedHoldings: ['CVX', 'XOM'],
          estimatedImpact: { yes: -1.82, no: 0.53 }
        }
      },
      {
        id: 'ven-2',
        question: 'Venezuela resumes oil exports to U.S. by Q2 2026?',
        description: 'Resolves YES if PDVSA shipments to U.S. refineries resume under any arrangement.',
        probability: 0.2834,
        volume: 1897234,
        outcomes: [
          { name: 'Yes', probability: 0.2834, price: 0.2834 },
          { name: 'No', probability: 0.7166, price: 0.7166 }
        ],
        endDate: '2026-06-30',
        polymarketUrl: 'https://polymarket.com/event/venezuela-oil-exports',
        category: 'Politics',
        portfolioImpact: {
          direction: 'positive',
          magnitude: 'medium',
          explanation: "Resumed exports highly positive for CVX with existing infrastructure for Venezuelan crude. Could add $2-3/share to valuation.",
          affectedHoldings: ['CVX', 'XOM'],
          estimatedImpact: { yes: 1.23, no: -0.28 }
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-ven-1',
        title: 'Chevron Extends Venezuela Operations Amid Uncertainty',
        source: 'Reuters',
        publishedAt: '2026-01-08',
        summary: 'Chevron receives 90-day OFAC license extension for Venezuelan operations.',
        url: '#',
        sentiment: 'neutral'
      }
    ]
  },
  {
    id: 'geopolitical',
    name: 'Taiwan Strait Tensions',
    shortName: 'Taiwan',
    description: 'U.S.-China tensions with implications for semiconductor supply chains.',
    exposureScore: 64.8,
    exposureExplanation: "TSMC manufactures chips for AAPL and NVDA. Escalation triggers risk-off selling across tech.",
    impactDirection: 'negative',
    affectedAssets: ['NVDA', 'AAPL', 'MSFT', 'TLT'],
    exposureType: 'portfolio',
    markets: [
      {
        id: 'geo-1',
        question: 'China military exercises near Taiwan in 2026?',
        description: 'Resolves YES if China conducts large-scale exercises within 50nm of Taiwan.',
        probability: 0.7234,
        volume: 5623478,
        outcomes: [
          { name: 'Yes', probability: 0.7234, price: 0.7234 },
          { name: 'No', probability: 0.2766, price: 0.2766 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/china-taiwan-exercises',
        category: 'Geopolitics',
        portfolioImpact: {
          direction: 'negative',
          magnitude: 'high',
          explanation: "Exercises trigger risk-off selling. NVDA (-8-12%), AAPL (-5-8%) face supply chain concerns. Treasuries rally as safe haven.",
          affectedHoldings: ['NVDA', 'AAPL', 'MSFT', 'TLT'],
          estimatedImpact: { yes: -3.47, no: 0.52 }
        }
      },
      {
        id: 'geo-2',
        question: 'New U.S. chip export controls on China in 2026?',
        description: 'Resolves YES if U.S. announces new semiconductor export restrictions.',
        probability: 0.7823,
        volume: 3234891,
        outcomes: [
          { name: 'Yes', probability: 0.7823, price: 0.7823 },
          { name: 'No', probability: 0.2177, price: 0.2177 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/chip-export-controls',
        category: 'Geopolitics',
        portfolioImpact: {
          direction: 'mixed',
          magnitude: 'high',
          explanation: "NVDA derives ~20% revenue from China. Long-term could accelerate domestic investment. AAPL faces potential retaliation.",
          affectedHoldings: ['NVDA', 'AAPL', 'MSFT'],
          estimatedImpact: { yes: -2.14, no: 0.98 }
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-geo-1',
        title: 'TSMC Accelerates Arizona Fab Expansion',
        source: 'Nikkei',
        publishedAt: '2026-01-08',
        summary: 'Taiwan Semiconductor announces additional $10B U.S. investment amid geopolitical concerns.',
        url: '#',
        sentiment: 'positive'
      }
    ]
  }
];

// Life exposure situations (affect real estate, crypto, education, health)
export const lifeSituations: Situation[] = [
  {
    id: 'real-estate',
    name: 'Housing & Mortgage Rates',
    shortName: 'Housing',
    description: 'Mortgage rates and housing market conditions affect your home equity value.',
    exposureScore: 78.2,
    exposureExplanation: "Your home equity ($52K) is sensitive to local Austin market conditions and mortgage rate movements affecting buyer demand.",
    impactDirection: 'mixed',
    affectedAssets: ['Home Equity'],
    exposureType: 'life',
    markets: [
      {
        id: 're-1',
        question: '30-year mortgage rate below 6% by March 2026?',
        description: 'Resolves YES if average 30-year fixed rate falls below 6%.',
        probability: 0.2834,
        volume: 2823456,
        outcomes: [
          { name: 'Yes', probability: 0.2834, price: 0.2834 },
          { name: 'No', probability: 0.7166, price: 0.7166 }
        ],
        endDate: '2026-03-31',
        polymarketUrl: 'https://polymarket.com/event/mortgage-rates',
        category: 'Real Estate',
        portfolioImpact: {
          direction: 'positive',
          magnitude: 'high',
          explanation: "Lower mortgage rates increase buyer demand. Your Austin condo could appreciate 5-8% as affordability improves.",
          affectedHoldings: ['Home Equity'],
          estimatedImpact: { yes: 2.84, no: -0.62 }
        }
      },
      {
        id: 're-2',
        question: 'Austin median home price above $600K in 2026?',
        description: 'Resolves YES if Austin-Round Rock MSA median exceeds $600K.',
        probability: 0.4523,
        volume: 892345,
        outcomes: [
          { name: 'Yes', probability: 0.4523, price: 0.4523 },
          { name: 'No', probability: 0.5477, price: 0.5477 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/austin-housing',
        category: 'Real Estate',
        portfolioImpact: {
          direction: 'positive',
          magnitude: 'medium',
          explanation: "Rising median prices directly increase your condo value. Strong market adds 8-12% to equity.",
          affectedHoldings: ['Home Equity'],
          estimatedImpact: { yes: 1.87, no: -0.94 }
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-re-1',
        title: 'Austin Housing Inventory Rises',
        source: 'Austin Business Journal',
        publishedAt: '2026-01-07',
        summary: 'Housing inventory up 15% YoY, giving buyers more negotiating power.',
        url: '#',
        sentiment: 'negative'
      }
    ]
  },
  {
    id: 'crypto-regulation',
    name: 'Cryptocurrency Regulation',
    shortName: 'Crypto',
    description: 'SEC and Congressional actions on crypto classification and exchange regulation.',
    exposureScore: 67.3,
    exposureExplanation: "Your crypto holdings ($12.4K BTC+ETH) face regulatory uncertainty. SEC classification of ETH as security would be particularly impactful.",
    impactDirection: 'mixed',
    affectedAssets: ['BTC', 'ETH'],
    exposureType: 'life',
    markets: [
      {
        id: 'crypto-1',
        question: 'SEC approves spot Ethereum ETF options trading by June 2026?',
        description: 'Resolves YES if SEC approves options on any spot ETH ETF.',
        probability: 0.5823,
        volume: 4523891,
        outcomes: [
          { name: 'Yes', probability: 0.5823, price: 0.5823 },
          { name: 'No', probability: 0.4177, price: 0.4177 }
        ],
        endDate: '2026-06-30',
        polymarketUrl: 'https://polymarket.com/event/eth-etf-options',
        category: 'Crypto',
        portfolioImpact: {
          direction: 'positive',
          magnitude: 'medium',
          explanation: "ETF options approval increases institutional access. Your ETH position could see 15-25% appreciation. BTC benefits from sentiment.",
          affectedHoldings: ['ETH', 'BTC'],
          estimatedImpact: { yes: 0.82, no: -0.23 }
        }
      },
      {
        id: 'crypto-2',
        question: 'Bitcoin above $150,000 by end of 2026?',
        description: 'Resolves YES if BTC trades above $150K on any major exchange Dec 31.',
        probability: 0.3423,
        volume: 12345678,
        outcomes: [
          { name: 'Yes', probability: 0.3423, price: 0.3423 },
          { name: 'No', probability: 0.6577, price: 0.6577 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/btc-150k',
        category: 'Crypto',
        portfolioImpact: {
          direction: 'positive',
          magnitude: 'high',
          explanation: "BTC at $150K implies ~50% gains. Your holdings grow from $8.2K to ~$12.3K. ETH typically follows with higher beta.",
          affectedHoldings: ['BTC', 'ETH'],
          estimatedImpact: { yes: 2.47, no: -0.78 }
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-crypto-1',
        title: 'Stablecoin Bill Gains Bipartisan Support',
        source: 'CoinDesk',
        publishedAt: '2026-01-08',
        summary: 'Proposed legislation establishes federal framework for stablecoin issuers.',
        url: '#',
        sentiment: 'positive'
      }
    ]
  },
  {
    id: 'education-costs',
    name: 'Education Costs & Policy',
    shortName: 'Education',
    description: 'College tuition trends and 529 plan policy affect your education savings.',
    exposureScore: 43.2,
    exposureExplanation: "Your 529 plan ($12.4K) is exposed to education cost inflation and potential tax law changes affecting plan benefits.",
    impactDirection: 'mixed',
    affectedAssets: ['529 Plan'],
    exposureType: 'life',
    markets: [
      {
        id: 'edu-1',
        question: 'Federal student loan forgiveness expansion in 2026?',
        description: 'Resolves YES if any new broad-based federal forgiveness program announced.',
        probability: 0.2134,
        volume: 1234567,
        outcomes: [
          { name: 'Yes', probability: 0.2134, price: 0.2134 },
          { name: 'No', probability: 0.7866, price: 0.7866 }
        ],
        endDate: '2026-12-31',
        polymarketUrl: 'https://polymarket.com/event/student-loan-forgiveness',
        category: 'Policy',
        portfolioImpact: {
          direction: 'positive',
          magnitude: 'low',
          explanation: "Forgiveness signals could affect 529 plan attractiveness but limited direct impact on current holdings.",
          affectedHoldings: ['529 Plan'],
          estimatedImpact: { yes: 0.12, no: -0.04 }
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-edu-1',
        title: 'College Tuition Inflation Slows',
        source: 'Chronicle of Higher Ed',
        publishedAt: '2026-01-06',
        summary: 'Average tuition increases at lowest rate in decade amid enrollment pressures.',
        url: '#',
        sentiment: 'positive'
      }
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare Costs & Coverage',
    shortName: 'Healthcare',
    description: 'Medical expense trends and insurance policy affect your outstanding bills.',
    exposureScore: 34.7,
    exposureExplanation: "Your medical debt ($2.1K) and ongoing healthcare needs are exposed to policy changes and cost inflation.",
    impactDirection: 'mixed',
    affectedAssets: ['Medical Bills'],
    exposureType: 'life',
    markets: [
      {
        id: 'health-1',
        question: 'ACA subsidies extended beyond 2025?',
        description: 'Resolves YES if enhanced ACA premium subsidies are extended.',
        probability: 0.5634,
        volume: 2345678,
        outcomes: [
          { name: 'Yes', probability: 0.5634, price: 0.5634 },
          { name: 'No', probability: 0.4366, price: 0.4366 }
        ],
        endDate: '2026-03-31',
        polymarketUrl: 'https://polymarket.com/event/aca-subsidies',
        category: 'Policy',
        portfolioImpact: {
          direction: 'positive',
          magnitude: 'low',
          explanation: "Extended subsidies reduce your insurance costs, freeing cash flow to pay down medical debt faster.",
          affectedHoldings: ['Medical Bills'],
          estimatedImpact: { yes: 0.08, no: -0.12 }
        }
      }
    ],
    relatedNews: [
      {
        id: 'news-health-1',
        title: 'Medical Debt Collection Rules Tightened',
        source: 'CFPB',
        publishedAt: '2026-01-09',
        summary: 'New regulations limit impact of medical debt on credit scores.',
        url: '#',
        sentiment: 'positive'
      }
    ]
  }
];

// Combined situations export
export const situations = [...portfolioSituations, ...lifeSituations];

// Generate impact markets for the most liquid market in each situation
export function generateImpactMarkets(market: Market, situationId: string): ImpactMarket[] {
  const baseSpx = 5847.23;
  const baseNdq = 20532.18;
  const baseRut = 2287.45;
  
  const impactMultipliers: Record<string, { yes: number; no: number }> = {
    'venezuela': { yes: -0.0152, no: 0.0078 },
    'fed-policy': { yes: 0.0247, no: -0.0118 },
    'tech-regulation': { yes: -0.0183, no: 0.0102 },
    'crypto-regulation': { yes: 0.0048, no: -0.0031 },
    'real-estate': { yes: 0.0134, no: -0.0067 },
    'geopolitical': { yes: -0.0348, no: 0.0052 },
    'education-costs': { yes: 0.0023, no: -0.0012 },
    'healthcare': { yes: 0.0018, no: -0.0009 }
  };
  
  const multiplier = impactMultipliers[situationId] || { yes: 0.01, no: -0.005 };
  
  return [
    {
      id: `${market.id}-yes-spx`,
      underlyingMarketId: market.id,
      underlyingQuestion: market.question,
      condition: 'YES',
      index: 'SPX',
      spotPrice: baseSpx,
      currentPrice: baseSpx * (1 + multiplier.yes),
      impliedChange: multiplier.yes * 100,
      expiryDate: market.endDate,
      volume: Math.floor(market.volume * 0.1523)
    },
    {
      id: `${market.id}-yes-ndq`,
      underlyingMarketId: market.id,
      underlyingQuestion: market.question,
      condition: 'YES',
      index: 'NDQ',
      spotPrice: baseNdq,
      currentPrice: baseNdq * (1 + multiplier.yes * 1.28),
      impliedChange: multiplier.yes * 1.28 * 100,
      expiryDate: market.endDate,
      volume: Math.floor(market.volume * 0.1187)
    },
    {
      id: `${market.id}-yes-rut`,
      underlyingMarketId: market.id,
      underlyingQuestion: market.question,
      condition: 'YES',
      index: 'RUT',
      spotPrice: baseRut,
      currentPrice: baseRut * (1 + multiplier.yes * 0.82),
      impliedChange: multiplier.yes * 0.82 * 100,
      expiryDate: market.endDate,
      volume: Math.floor(market.volume * 0.0823)
    },
    {
      id: `${market.id}-no-spx`,
      underlyingMarketId: market.id,
      underlyingQuestion: market.question,
      condition: 'NO',
      index: 'SPX',
      spotPrice: baseSpx,
      currentPrice: baseSpx * (1 + multiplier.no),
      impliedChange: multiplier.no * 100,
      expiryDate: market.endDate,
      volume: Math.floor(market.volume * 0.1423)
    },
    {
      id: `${market.id}-no-ndq`,
      underlyingMarketId: market.id,
      underlyingQuestion: market.question,
      condition: 'NO',
      index: 'NDQ',
      spotPrice: baseNdq,
      currentPrice: baseNdq * (1 + multiplier.no * 1.18),
      impliedChange: multiplier.no * 1.18 * 100,
      expiryDate: market.endDate,
      volume: Math.floor(market.volume * 0.1087)
    },
    {
      id: `${market.id}-no-rut`,
      underlyingMarketId: market.id,
      underlyingQuestion: market.question,
      condition: 'NO',
      index: 'RUT',
      spotPrice: baseRut,
      currentPrice: baseRut * (1 + multiplier.no * 0.73),
      impliedChange: multiplier.no * 0.73 * 100,
      expiryDate: market.endDate,
      volume: Math.floor(market.volume * 0.0723)
    }
  ];
}

export function getMostLiquidMarket(situation: Situation): Market {
  return situation.markets.reduce((max, market) => 
    market.volume > max.volume ? market : max
  );
}
