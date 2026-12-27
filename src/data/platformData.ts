export type MarketSymbol = 'XAUUSD' | 'EURUSD' | 'GBPUSD' | 'BTCUSD' | 'ETHUSD' | 'US100';
export type TickerSymbol = MarketSymbol | 'XAGUSD' | 'USDJPY' | 'US30';
export type Timeframe = '1m' | '5m' | '15m' | '30m' | '1H' | '4H' | '1D';

export const CHART_SYMBOLS: MarketSymbol[] = ['XAUUSD', 'EURUSD', 'GBPUSD', 'BTCUSD', 'ETHUSD', 'US100'];
export const TIMEFRAMES: Timeframe[] = ['1m', '5m', '15m', '30m', '1H', '4H', '1D'];

interface MarketConfig {
  symbol: TickerSymbol;
  name: string;
  /** Starting point for DEMO candles only; not a market quote. */
  basePrice: number;
  baseChange24h: number;
  volatility: number;
  decimals: number;
  spread: number;
  binanceSymbol?: string;
}

export const MARKET_SYMBOLS: MarketConfig[] = [
  {symbol: 'XAUUSD', name: 'Gold / US Dollar', basePrice: 3980, baseChange24h: 0.42, volatility: 0.0016, decimals: 2, spread: 0.3},
  {symbol: 'XAGUSD', name: 'Silver / US Dollar', basePrice: 48.5, baseChange24h: 0.31, volatility: 0.0022, decimals: 3, spread: 0.02},
  {symbol: 'EURUSD', name: 'Euro / US Dollar', basePrice: 1.085, baseChange24h: -0.12, volatility: 0.0006, decimals: 5, spread: 0.00008},
  {symbol: 'GBPUSD', name: 'British Pound / US Dollar', basePrice: 1.272, baseChange24h: 0.08, volatility: 0.0007, decimals: 5, spread: 0.0001},
  {symbol: 'USDJPY', name: 'US Dollar / Japanese Yen', basePrice: 151.4, baseChange24h: 0.15, volatility: 0.0007, decimals: 3, spread: 0.012},
  {symbol: 'BTCUSD', name: 'Bitcoin / US Dollar', basePrice: 95000, baseChange24h: 1.1, volatility: 0.0025, decimals: 2, spread: 8, binanceSymbol: 'BTCUSDT'},
  {symbol: 'ETHUSD', name: 'Ethereum / US Dollar', basePrice: 3300, baseChange24h: 0.9, volatility: 0.003, decimals: 2, spread: 0.8, binanceSymbol: 'ETHUSDT'},
  {symbol: 'US100', name: 'Nasdaq 100 Index', basePrice: 27500, baseChange24h: -0.38, volatility: 0.0014, decimals: 2, spread: 2.6},
  {symbol: 'US30', name: 'Dow Jones 30 Index', basePrice: 44000, baseChange24h: 0.2, volatility: 0.001, decimals: 1, spread: 3},
];

export const VISUALS = {
  desktopDevice: '/src/assets/images/desktop_trading_workstation_1798011649801.jpg',
  mobileDevice: '/src/assets/images/mobile_trading_device_1798011648646.jpg',
};

interface ShowcaseFeature {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  capabilities: string[];
  benefits: string[];
  note?: string;
  image: string;
  imageAlt: string;
  iconName: string;
  customVisual?: 'risk-tools';
}

const shot = (file: string) => `/assets/aistudio/${file}`;

const FEATURES: Omit<ShowcaseFeature, 'number' | 'imageAlt'>[] = [
  {
    id: 'dashboard', category: 'Overview', title: 'Trading Dashboard', iconName: 'LayoutDashboard',
    description: 'View your complete trading overview, including account balance, equity, profit and loss, open trades, closed trades and AI performance.',
    capabilities: ['Balance and equity overview', 'Open and closed trades', 'Profit and loss tracking'],
    benefits: ['See your whole account in one place', 'Works on desktop and mobile'],
    image: shot('AH_Trading__Smart_Gold_Markets_e68f6488.png'),
  },
  {
    id: 'market-watch', category: 'Markets', title: 'Market Watch', iconName: 'ListOrdered',
    description: 'Monitor Forex, Gold, Silver, Crypto, Indices and Futures with prices, spreads and market movements.',
    capabilities: ['Multi-asset watchlist', 'Bid, ask and spread columns', 'Daily change at a glance'],
    benefits: ['Spot movers quickly', 'Compare markets side by side'],
    image: shot('ChatGPT_Image_Dec_22__2026__11_21_28_PM_0268ac7b.webp'),
  },
  {
    id: 'live-charts', category: 'Charting', title: 'Live Charts', iconName: 'CandlestickChart',
    description: 'Professional interactive charts with multiple timeframes, indicators, drawing tools and LONG/SHORT risk-to-reward tools.',
    capabilities: ['Multiple timeframes', 'EMA, support/resistance and trendlines', 'LONG/SHORT risk-to-reward boxes'],
    benefits: ['Plan entries visually', 'Keep analysis and risk on one chart'],
    image: shot('AH-TRADING-XAUUSD-5m-1797958758587_168746b7.png'),
  },
  {
    id: 'liquidity-heatmap', category: 'Liquidity', title: 'Forex Liquidity Heatmap', iconName: 'Flame',
    description: 'Identify liquidity zones, equal highs and lows, buy-side and sell-side liquidity, stop-loss clusters and potential liquidity sweeps.',
    capabilities: ['Liquidity zone mapping', 'Buy-side and sell-side levels', 'Sweep identification'],
    benefits: ['Understand where orders may rest', 'Add context to entries and stops'],
    image: shot('ChatGPT_Image_Dec_22__2026__11_21_34_PM_b5d30bb2.webp'),
  },
  {
    id: 'sentiment', category: 'Sentiment', title: 'Sentiment Analysis', iconName: 'BrainCircuit',
    description: 'Understand bullish and bearish market sentiment using available news, positioning, volume and sentiment data.',
    capabilities: ['Bullish and bearish readings', 'Multi-timeframe alignment', 'News and positioning inputs'],
    benefits: ['Check your bias against the market', 'See conflicting signals early'],
    image: shot('ChatGPT_Image_Dec_22__2026__11_21_40_PM_49dca3f3.webp'),
  },
  {
    id: 'fusion-engine', category: 'AI', title: 'AH Fusion Engine', iconName: 'Cpu',
    description: 'The central intelligence engine combines technical analysis, liquidity, sentiment, market structure, news and multiple timeframes to evaluate market conditions.',
    capabilities: ['Multi-asset scanning', 'Confluence ranking', 'BUY, SELL or WAIT guidance'],
    benefits: ['Review many markets in one view', 'Filter setups by confluence'],
    note: 'Analysis is educational and does not guarantee results.',
    image: shot('ChatGPT_Image_Dec_22__2026__11_21_42_PM_702ca3fb.webp'),
  },
  {
    id: 'ai-assistant', category: 'AI', title: 'AI Assistant', iconName: 'Bot',
    description: 'Your trading assistant for market questions, trading education, technical guidance and platform help.',
    capabilities: ['Market questions', 'Trading education', 'Platform assistance'],
    benefits: ['Get explanations while you work', 'Learn concepts in context'],
    image: shot('ChatGPT_Image_Dec_22__2026__11_21_40_PM__1__001ad0eb.webp'),
  },
  {
    id: 'economic-calendar', category: 'Macro', title: 'Economic Calendar', iconName: 'CalendarClock',
    description: 'Follow scheduled economic releases with PKT and IST times so you can plan around high-impact news.',
    capabilities: ['Upcoming releases', 'Impact levels', 'PKT and IST times'],
    benefits: ['Avoid being surprised by news', 'Plan your session ahead'],
    image: shot('ChatGPT_Image_Dec_22__2026__11_21_53_PM_3b135daa.webp'),
  },
  {
    id: 'macro-positioning', category: 'Macro', title: 'Positioning & Currency Strength', iconName: 'Globe',
    description: 'Review institutional positioning filings, G10 currency strength, rate differentials and Forex sessions together.',
    capabilities: ['COT positioning', 'G10 currency strength', 'Session clock'],
    benefits: ['Add higher-timeframe context', 'Know which session is active'],
    image: shot('ChatGPT_Image_Dec_22__2026__11_21_31_PM_db07a2b5.webp'),
  },
  {
    id: 'risk-tools', category: 'Risk', title: 'Risk Management Tools', iconName: 'Target',
    description: 'Calculate position size, risk amount and reward from your balance, risk percentage and stop distance before you enter.',
    capabilities: ['Position size calculator', 'Risk-to-reward planning', 'LONG and SHORT modes'],
    benefits: ['Decide your risk before the trade', 'Keep sizing consistent'],
    image: '/src/assets/images/advanced_tools_visual_1798011647722.jpg', customVisual: 'risk-tools',
  },
  {
    id: 'journal', category: 'Performance', title: 'Trading Journal & History', iconName: 'BookOpen',
    description: 'Log your trades and review your history and performance over time.',
    capabilities: ['Trade logging', 'History and audit ledger', 'Performance summary'],
    benefits: ['Learn from past trades', 'Keep yourself accountable'],
    image: shot('ChatGPT_Image_Dec_22__2026__11_21_56_PM_d676d0db.webp'),
  },
  {
    id: 'vip-group', category: 'Community', title: 'AH VIP Group Chat', iconName: 'Crown',
    description: 'Discuss markets with other members, with the AI assistant available inside the group.',
    capabilities: ['Member chat', 'AI help in the conversation'],
    benefits: ['Share ideas with other traders', 'Ask questions together'],
    image: shot('ChatGPT_Image_Dec_22__2026__11_21_45_PM_c9ac524c.webp'),
  },
  {
    id: 'backtesting', category: 'Practice', title: 'Backtesting & Paper Trading', iconName: 'ShieldCheck',
    description: 'Test strategies against historical market data, then practise with market prices without risking real capital.',
    capabilities: ['Win rate and drawdown review', 'Profitability and performance metrics', 'Paper trading'],
    benefits: ['Test ideas before using real money', 'Build confidence with practice'],
    note: 'Past or simulated performance does not predict future results.',
    image: '/src/assets/images/ai_trade_setups_visual_1798011647562.jpg',
  },
];

export const SHOWCASE_FEATURES: ShowcaseFeature[] = FEATURES.map((f, i) => ({
  ...f,
  number: String(i + 1).padStart(2, '0'),
  imageAlt: `AH TRADING ${f.title}`,
}));

export const TECHNOLOGY_PILLARS = [
  {iconName: 'Activity', title: 'Market Data Feeds', detail: 'Prices, historical candles, volume and market depth from available data feeds.'},
  {iconName: 'Layers', title: 'Multi-Timeframe Structure', detail: 'BOS, CHoCH, order blocks and fair value gaps across timeframes.'},
  {iconName: 'Flame', title: 'Liquidity Awareness', detail: 'Buy-side and sell-side liquidity, equal highs and lows, and sweeps.'},
  {iconName: 'Cpu', title: 'AH Fusion Engine', detail: 'Technical, liquidity, sentiment and news inputs evaluated together.'},
  {iconName: 'Landmark', title: 'Institutional Positioning', detail: 'COT filings and currency strength for higher-timeframe context.'},
  {iconName: 'CalendarClock', title: 'Economic Calendar', detail: 'Scheduled releases such as CPI, PPI and FOMC in local time.'},
  {iconName: 'ShieldCheck', title: 'Risk Discipline', detail: 'Position sizing and risk-to-reward planning before every entry.'},
  {iconName: 'Globe', title: 'Multi-Asset Coverage', detail: 'Forex, metals, crypto, indices and futures in one place.'},
];
