# Gatsby MVP - Project Report

## Executive Summary
Gatsby is a risk translation layer that connects users' financial exposures to prediction markets, enabling them to monitor and hedge against real-world events that could impact their portfolios.

## MVP Architecture

### Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom dark theme (Bloomberg Terminal aesthetic)
- **Charts**: Recharts for distributions and visualizations
- **State Management**: React hooks + Context
- **Data**: Mix of Polymarket API + synthetic data

### Project Structure
```
gatsby/
├── app/
│   ├── layout.tsx           # Root layout with dark theme
│   ├── page.tsx             # Main dashboard
│   ├── globals.css          # Global styles + CSS variables
│   └── api/
│       └── polymarket/
│           └── route.ts     # Polymarket API proxy
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # Top navigation bar
│   │   ├── Sidebar.tsx      # Portfolio summary sidebar
│   │   └── Container.tsx    # Main content wrapper
│   ├── portfolio/
│   │   ├── PortfolioSummary.tsx    # Asset breakdown
│   │   ├── AssetCard.tsx           # Individual asset display
│   │   └── PortfolioChart.tsx      # Portfolio pie chart
│   ├── situations/
│   │   ├── SituationCard.tsx       # Situation cluster card
│   │   ├── MarketRow.tsx           # Individual market in situation
│   │   ├── ExposureExplanation.tsx # LLM-generated exposure text
│   │   └── SituationGrid.tsx       # Grid of all situations
│   ├── markets/
│   │   ├── ImpactMarket.tsx        # Impact market display
│   │   ├── ImpactMarketGrid.tsx    # 6-market grid (YES/NO × SPX/NDQ/RUT)
│   │   ├── PriceDisplay.tsx        # Price with change indicator
│   │   └── LiquidityBadge.tsx      # Volume indicator
│   ├── distributions/
│   │   ├── DiscreteDistribution.tsx    # Bar chart for discrete outcomes
│   │   ├── ContinuousDistribution.tsx  # Implied continuous curve
│   │   └── PnLDistribution.tsx         # Portfolio PnL distribution
│   ├── hedging/
│   │   ├── HedgeSlider.tsx         # -1 to 1 protection slider
│   │   ├── HedgeBundle.tsx         # Bundle of hedge positions
│   │   ├── VarianceDisplay.tsx     # PnL variance visualization
│   │   └── HedgeImpact.tsx         # Before/after comparison
│   ├── news/
│   │   ├── NewsCard.tsx            # Individual news article
│   │   ├── NewsFeed.tsx            # News feed for situation
│   │   └── NewsSource.tsx          # Source attribution
│   └── ui/
│       ├── Card.tsx                # Reusable card component
│       ├── Badge.tsx               # Status/category badges
│       ├── Slider.tsx              # Custom slider component
│       ├── Tabs.tsx                # Tab navigation
│       └── Tooltip.tsx             # Information tooltips
├── lib/
│   ├── polymarket.ts       # Polymarket API client
│   ├── portfolio.ts        # Portfolio data & calculations
│   ├── situations.ts       # Situation clustering logic
│   ├── impactMarkets.ts    # Impact market generation
│   ├── distributions.ts    # Distribution calculations
│   ├── hedging.ts          # Hedge bundle calculations
│   └── mockData.ts         # All synthetic/mock data
├── types/
│   └── index.ts            # TypeScript type definitions
├── public/
│   └── logo.svg            # Gatsby logo
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Data Models

### Portfolio (Alex Michael)
```typescript
interface Portfolio {
  owner: string;
  totalValue: number;
  assets: Asset[];
  liabilities: Liability[];
}

interface Asset {
  id: string;
  name: string;
  type: 'stock' | 'bond' | 'real_estate' | 'crypto' | 'cash' | 'education';
  value: number;
  ticker?: string;
  allocation: number;
  beta: { SPX: number; NDQ: number; RUT: number };
}
```

**Alex Michael's Portfolio (~$250,000)**:
- Stocks: $120,000 (AAPL, MSFT, NVDA, CVX, XOM)
- Bonds: $40,000 (Treasury, Corporate)
- Real Estate: $60,000 (REIT holdings)
- Cash: $15,000
- Crypto: $10,000 (BTC, ETH)
- Liabilities: $5,000 (student loans, medical bills)

### Situations
```typescript
interface Situation {
  id: string;
  name: string;
  description: string;
  markets: Market[];
  exposureScore: number;  // 0-100
  exposureExplanation: string;
  relatedNews: NewsArticle[];
}

interface Market {
  id: string;
  question: string;
  probability: number;
  volume: number;
  outcomes: Outcome[];
  endDate: string;
  polymarketUrl: string;
}
```

### Impact Markets
```typescript
interface ImpactMarket {
  id: string;
  underlyingMarket: Market;
  condition: 'YES' | 'NO';
  index: 'SPX' | 'NDQ' | 'RUT';
  currentPrice: number;
  impliedChange: number;  // % change if condition met
  expiryDate: string;
  volume: number;
}
```

### Hedging
```typescript
interface HedgeBundle {
  situations: SituationHedge[];
  totalCost: number;
  varianceReduction: number;
}

interface SituationHedge {
  situationId: string;
  positions: HedgePosition[];
  protectionLevel: number;  // -1 to 1
}
```

## UI Specifications

### Color Palette (Bloomberg-inspired dark theme)
```css
:root {
  --bg-primary: #0a0a0f;       /* Near black */
  --bg-secondary: #12121a;     /* Card backgrounds */
  --bg-tertiary: #1a1a24;      /* Elevated elements */
  --border: #2a2a3a;           /* Subtle borders */
  --text-primary: #e8e8ec;     /* Main text */
  --text-secondary: #8888a0;   /* Muted text */
  --accent-green: #00d26a;     /* Positive/gains */
  --accent-red: #ff4757;       /* Negative/losses */
  --accent-blue: #3b82f6;      /* Primary actions */
  --accent-orange: #ff9f43;    /* Warnings/attention */
  --accent-purple: #a855f7;    /* Special highlights */
}
```

### Typography
- **Headings**: JetBrains Mono (monospace, terminal feel)
- **Body**: Inter (clean, readable)
- **Data**: IBM Plex Mono (numbers, prices)

### Layout
1. **Header** (64px): Logo, user info, global actions
2. **Sidebar** (280px): Portfolio summary, quick stats
3. **Main Content**: Scrollable dashboard with sections

### Dashboard Sections
1. **Portfolio Overview** - Pie chart + asset table
2. **Risk Exposure Summary** - Heat map of situations
3. **Situations Grid** - Expandable situation cards
4. **Hedging Control Panel** - Slider + bundle visualization
5. **PnL Impact** - Distribution charts

## Implementation Details

### 1. Polymarket Integration
```typescript
// Fetch from Polymarket CLOB API
async function fetchMarkets(): Promise<Market[]> {
  const response = await fetch('https://clob.polymarket.com/markets');
  return response.json();
}
```

If API fails, fallback to curated mock data with realistic markets.

### 2. Situation Clustering (Mock for MVP)
Pre-defined situations:
1. **U.S.-Venezuela Relations** - Oil, sanctions, regime change
2. **Federal Reserve Policy** - Rate decisions, inflation
3. **Tech Sector Regulation** - Antitrust, AI regulation
4. **Energy Markets** - Oil prices, renewables policy
5. **Geopolitical Tensions** - Taiwan, Russia/Ukraine
6. **U.S. Elections 2026** - Midterms, key races

### 3. Exposure Scoring
Simple heuristic based on portfolio composition:
- Energy stocks → high exposure to Venezuela, oil markets
- Tech stocks → high exposure to regulation, Fed policy
- Real estate → high exposure to interest rates
- Crypto → high exposure to regulatory markets

### 4. Impact Market Pricing
For each liquid market in a situation:
```typescript
function generateImpactMarkets(market: Market): ImpactMarket[] {
  const baseSpx = 5800;  // Current SPX
  const baseNdq = 20500; // Current NDQ  
  const baseRut = 2300;  // Current RUT
  
  // YES scenario typically priced at premium/discount
  // based on perceived market impact
  return [
    { condition: 'YES', index: 'SPX', price: baseSpx * 1.02, ... },
    { condition: 'YES', index: 'NDQ', price: baseNdq * 1.03, ... },
    { condition: 'YES', index: 'RUT', price: baseRut * 1.01, ... },
    { condition: 'NO', index: 'SPX', price: baseSpx * 0.99, ... },
    { condition: 'NO', index: 'NDQ', price: baseNdq * 0.98, ... },
    { condition: 'NO', index: 'RUT', price: baseRut * 0.995, ... },
  ];
}
```

### 5. Distribution Visualization
For discrete markets (e.g., "When will X happen?"):
- Display bar chart of outcome probabilities
- Fit continuous distribution using kernel density estimation
- Show implied mean and variance

### 6. PnL Distribution
```typescript
// Log-normal approximation
function portfolioPnL(mu: number, sigma: number): Distribution {
  return {
    type: 'lognormal',
    mean: mu,      // Expected return
    stdDev: sigma, // Volatility
  };
}

// Variance reduction from hedge
function hedgedVariance(baseVariance: number, hedgeLevel: number): number {
  // hedgeLevel: -1 (2x leverage) to 1 (full protection)
  const protection = (1 + hedgeLevel) / 2;  // 0 to 1
  return baseVariance * (1 - protection * 0.7);  // Max 70% reduction
}
```

### 7. News Feed (Mock)
Pre-written news articles for each situation, styled like Bloomberg/Reuters.

## User Flow

1. **Landing** → Dashboard loads with Alex Michael's portfolio
2. **Scan Situations** → User sees grid of ~6 situations affecting them
3. **Explore Situation** → Click to expand, see markets + news
4. **View Impact** → See impact markets for most liquid market
5. **Adjust Hedge** → Use slider to set protection level
6. **See Results** → PnL distribution updates in real-time

## Success Metrics for Demo
- [ ] Visually impressive dark theme
- [ ] Smooth animations and transitions
- [ ] Interactive hedge slider with real-time updates
- [ ] Clear visualization of risk reduction
- [ ] Professional, institutional feel

## Timeline
- **Phase 1**: Project setup, layout, portfolio display (2 hours)
- **Phase 2**: Situations, markets, news (3 hours)
- **Phase 3**: Impact markets, distributions (2 hours)
- **Phase 4**: Hedging panel, PnL visualization (2 hours)
- **Phase 5**: Polish, animations, final touches (1 hour)

---

*This document serves as the blueprint for the Gatsby MVP implementation.*
