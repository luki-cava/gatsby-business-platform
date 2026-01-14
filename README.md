# Gatsby - Parametric Insurance Platform

A B2B parametric insurance marketplace that enables businesses to hedge operational risks through prediction markets, replacing opaque traditional insurance with transparent, market-priced protection.

## Overview

Gatsby transforms business risk management by offering parametric contracts that settle on objective, verifiable events:

- **Transparent Pricing**: Market-determined premiums update in real-time
- **Instant Settlement**: Contracts settle automatically when triggering events occur
- **Tradeable**: Businesses can exit positions when exposures change
- **Customizable**: Bundle multiple contracts to create bespoke coverage
- **No Claims Process**: Objective event resolution eliminates disputes

## Demo

The MVP showcases a Miami Beach hotel chain (Beachfront Properties LLC) hedging various business risks:

- **Hurricane Risk**: Property damage and business interruption
- **Tourism Demand**: Consumer confidence and travel patterns
- **Labor Market**: Minimum wage and employment conditions
- **Interest Rates**: Financing costs and consumer behavior

## Features

- **Risk Dashboard**: Visual map of business exposures across categories
- **Situation Monitoring**: Relevant prediction markets clustered by business impact
- **Impact Analysis**: AI-generated explanations of how events affect specific operations
- **Hedge Builder**: Construct customized parametric insurance bundles
- **Portfolio Management**: Track active hedges with real-time P&L

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) to view the platform.

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main dashboard
├── components/
│   ├── ActiveHedges.tsx     # Active contract positions
│   ├── BusinessSidebar.tsx  # Business profile sidebar
│   ├── ExposureOverview.tsx # Risk exposure summary
│   ├── Header.tsx           # Navigation header
│   ├── InsuranceBundle.tsx  # Bundle configuration modal
│   ├── NewsFeed.tsx         # Related news articles
│   └── SituationCard.tsx    # Risk situation cards
├── lib/
│   ├── calculations.ts      # Financial calculations
│   └── mockData.ts          # Demo data
└── types/
    └── index.ts             # TypeScript interfaces
```

## License

MIT
