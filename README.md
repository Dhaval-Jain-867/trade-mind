# TradeMind - AI-Assisted Algorithmic Trading Platform

TradeMind is a full-stack algorithmic paper-trading platform designed to simulate stock market trading, visualize technical analysis indicators in real-time, and provide an AI Trading Copilot for actionable buy/sell suggestions.

## Features
- **Real-Time Market Simulation:** High-frequency mock tick generator mimicking real market data.
- **AI Trading Copilot:** Synthesizes technical indicators (RSI, EMA, Bollinger Bands) into human-readable trading suggestions.
- **Automated Trading Engines:** Turn on automated strategies that execute trades based on mathematical rules.
- **Risk Management:** Built-in guardrails limiting position sizes, maximum orders, and daily drawdown.
- **Live Dashboard:** React/Vite frontend with candlestick charts, live portfolio tracking, and an order tape.

## Tech Stack
- **Backend:** Python, FastAPI
- **Frontend:** React, TypeScript, Vite, TailwindCSS
- **Data Visualization:** Recharts, Custom Canvas Candlesticks

## How to Run

### 1. Start the Backend (FastAPI)
Open a terminal and run:
```bash
cd trade-mind
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 2. Start the Frontend (React)
Open a second terminal and run:
```bash
cd trade-mind/frontend
npm install
npm run dev
```

Navigate to `http://localhost:5173` in your browser.

## Architecture
- **Market Data Engine:** Generates ticks, aggregates them into OHLC (Open, High, Low, Close) candlesticks.
- **Strategy Registry:** Evaluates technical conditions per tick.
- **Paper Engine:** Simulates trade execution without slippage.
- **Risk Manager:** Intercepts signals and validates them against user-defined guardrails.
