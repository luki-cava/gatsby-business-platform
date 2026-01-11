# Gatsby

**Risk Translation Layer for Portfolio Hedging via Prediction Markets**

Gatsby is a platform that connects your financial exposures to prediction markets, enabling you to monitor and hedge against real-world events that could impact your portfolio.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

## Features

- **Portfolio Risk Analysis** - Monitor your stock and bond holdings with real-time exposure scoring
- **Situation Clustering** - Prediction markets grouped into relevant "situations" (Fed Policy, Tech Regulation, Geopolitics, etc.)
- **Impact Markets** - Conditional futures showing how index prices move based on event outcomes
- **Life Asset Tracking** - Separate monitoring for real estate, crypto, education, and health exposures
- **Hedge Control** - Interactive slider to adjust protection/leverage with live variance visualization
- **Optimal Insurance** - One-click optimal hedge calculation based on your exposure profile
- **Insurance Bundle** - Recommended hedge positions with historical performance comparison

## Demo

This is an MVP demo showcasing the platform with synthetic data for investor Alex Michael (~$320K net worth).

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

## Project Structure

```
├── app/                  # Next.js app router
│   ├── page.tsx         # Main dashboard
│   ├── layout.tsx       # Root layout
│   └── globals.css      # Global styles
├── components/          # React components
│   ├── Header.tsx
│   ├── PortfolioSidebar.tsx
│   ├── SituationCard.tsx
│   ├── HedgingPanel.tsx
│   ├── InsuranceBundle.tsx
│   └── ...
├── lib/                 # Utilities & data
│   ├── mockData.ts      # Synthetic portfolio & market data
│   └── calculations.ts  # Financial calculations
└── types/               # TypeScript definitions
    └── index.ts
```

## License

MIT
