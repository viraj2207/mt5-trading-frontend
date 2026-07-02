// Deterministic mock data for the trading platform.
// All numbers are illustrative — no live MT5 connection.

export type Side = "BUY" | "SELL";
export type Status = "OPEN" | "CLOSED" | "PENDING" | "CANCELLED";
export type StrategyStatus = "RUNNING" | "PAUSED" | "STOPPED" | "BACKTESTING";

export const account = {
  id: "MT5-8842139",
  broker: "ICMarkets-Live04",
  server: "ICMarkets-Live04",
  leverage: 500,
  currency: "USD",
  balance: 128_540.22,
  equity: 131_902.18,
  margin: 18_240.10,
  freeMargin: 113_662.08,
  marginLevel: 723.18, // percent
  dailyPnl: 2_104.55,
  dailyPnlPct: 1.62,
  weeklyPnl: 6_482.34,
  weeklyPnlPct: 5.27,
  monthlyPnl: 18_341.90,
  monthlyPnlPct: 16.6,
  winRate: 64.8,
  profitFactor: 2.14,
  maxDrawdown: -8.4,
  sharpe: 1.92,
};

export const equityCurve: { t: string; equity: number; balance: number }[] = (() => {
  const out = [];
  let eq = 110_000, bal = 110_000;
  for (let i = 0; i < 90; i++) {
    const drift = (Math.sin(i / 6) + Math.cos(i / 3.2)) * 380 + (i * 240);
    const noise = ((i * 9301 + 49297) % 233280) / 233280 - 0.5;
    eq = 110_000 + drift + noise * 1800;
    bal = eq - (Math.sin(i / 4) * 600);
    const d = new Date(); d.setDate(d.getDate() - (90 - i));
    out.push({ t: d.toISOString().slice(5, 10), equity: Math.round(eq), balance: Math.round(bal) });
  }
  return out;
})();

export const pnlBars = Array.from({ length: 14 }, (_, i) => {
  const v = Math.round((Math.sin(i * 1.3) * 800 + Math.cos(i / 2) * 600) + (i % 3 === 0 ? -400 : 600));
  const d = new Date(); d.setDate(d.getDate() - (13 - i));
  return { day: d.toLocaleDateString("en-US", { weekday: "short" }), pnl: v };
});

export const allocation = [
  { name: "FX Majors", value: 42, color: "var(--color-chart-1)" },
  { name: "Indices",   value: 24, color: "var(--color-chart-2)" },
  { name: "Metals",    value: 16, color: "var(--color-chart-3)" },
  { name: "Crypto",    value: 12, color: "var(--color-chart-5)" },
  { name: "Energy",    value: 6,  color: "var(--color-chart-4)" },
];

export const strategies = [
  { id: "STR-001", name: "Momentum Breakout v3", symbol: "EURUSD", tf: "M15", status: "RUNNING" as StrategyStatus, pnl: 4820.12, pnlPct: 12.4, trades: 184, winRate: 67.3, sharpe: 2.1, drawdown: -3.2, mode: "Live" },
  { id: "STR-002", name: "Mean Reversion FX",     symbol: "GBPUSD", tf: "H1",  status: "RUNNING" as StrategyStatus, pnl: 2104.50, pnlPct: 6.8,  trades: 92,  winRate: 71.0, sharpe: 1.8, drawdown: -2.4, mode: "Live" },
  { id: "STR-003", name: "Gold Scalper Pro",      symbol: "XAUUSD", tf: "M5",  status: "PAUSED"  as StrategyStatus, pnl: -342.18, pnlPct: -1.1, trades: 312, winRate: 58.1, sharpe: 0.9, drawdown: -5.8, mode: "Paper" },
  { id: "STR-004", name: "Nasdaq Trend Rider",    symbol: "US100",  tf: "H4",  status: "RUNNING" as StrategyStatus, pnl: 7240.80, pnlPct: 18.9, trades: 41,  winRate: 73.2, sharpe: 2.6, drawdown: -4.1, mode: "Live" },
  { id: "STR-005", name: "BTC Grid Bot",          symbol: "BTCUSD", tf: "M30", status: "BACKTESTING" as StrategyStatus, pnl: 1840.20, pnlPct: 4.2, trades: 220, winRate: 62.5, sharpe: 1.4, drawdown: -6.3, mode: "Paper" },
  { id: "STR-006", name: "London Open Breakout",  symbol: "GBPJPY", tf: "M15", status: "STOPPED" as StrategyStatus, pnl: 980.40,  pnlPct: 2.6,  trades: 58,  winRate: 60.3, sharpe: 1.2, drawdown: -3.8, mode: "Paper" },
];

export const positions = [
  { id: "P-9981", symbol: "EURUSD", side: "BUY" as Side,  volume: 1.5, open: 1.0842, current: 1.0871, sl: 1.0810, tp: 1.0920, pnl: 435.00,  pnlPips: 29 },
  { id: "P-9982", symbol: "XAUUSD", side: "SELL" as Side, volume: 0.5, open: 2384.50, current: 2381.20, sl: 2392.00, tp: 2368.00, pnl: 165.00, pnlPips: 33 },
  { id: "P-9983", symbol: "US100",  side: "BUY" as Side,  volume: 2.0, open: 19_842.5, current: 19_910.2, sl: 19_780, tp: 20_050, pnl: 1354.00, pnlPips: 67 },
  { id: "P-9984", symbol: "GBPUSD", side: "SELL" as Side, volume: 1.0, open: 1.2741, current: 1.2755, sl: 1.2780, tp: 1.2700, pnl: -140.00, pnlPips: -14 },
  { id: "P-9985", symbol: "BTCUSD", side: "BUY" as Side,  volume: 0.1, open: 67_140.0, current: 67_842.5, sl: 66_400, tp: 69_200, pnl: 70.25, pnlPips: 702 },
];

export const orders = [
  { id: "O-4421", symbol: "EURUSD", side: "BUY" as Side,  type: "BUY LIMIT",  volume: 1.0, price: 1.0780, sl: 1.0740, tp: 1.0860, placed: "2h ago" },
  { id: "O-4422", symbol: "XAUUSD", side: "SELL" as Side, type: "SELL STOP",  volume: 0.5, price: 2400.0, sl: 2412.0, tp: 2370.0, placed: "4h ago" },
  { id: "O-4423", symbol: "US30",   side: "BUY" as Side,  type: "BUY STOP",   volume: 1.5, price: 40_200, sl: 40_080, tp: 40_500, placed: "1d ago" },
];

export const trades = Array.from({ length: 24 }, (_, i) => {
  const syms = ["EURUSD","GBPUSD","XAUUSD","US100","BTCUSD","USDJPY","AUDUSD","US30"];
  const symbol = syms[i % syms.length];
  const side: Side = i % 3 === 0 ? "SELL" : "BUY";
  const win = (i * 7 + 3) % 10 > 3;
  const pnl = win ? Math.round(80 + (i * 47) % 900) : -Math.round(40 + (i * 31) % 420);
  const d = new Date(); d.setHours(d.getHours() - i * 5);
  return {
    id: `T-${10_000 - i}`, symbol, side, volume: +(0.1 * ((i % 8) + 1)).toFixed(1),
    open: +(1 + (i % 100) / 100).toFixed(4), close: +(1 + ((i + 5) % 100) / 100).toFixed(4),
    pnl, closedAt: d.toLocaleString("en-US", { month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" }),
    strategy: ["Momentum Breakout v3","Mean Reversion FX","Gold Scalper Pro","Nasdaq Trend Rider"][i % 4],
  };
});

export const symbols = [
  { symbol: "EURUSD",  bid: 1.08712, ask: 1.08714, change: 0.32, spread: 0.2 },
  { symbol: "GBPUSD",  bid: 1.27551, ask: 1.27554, change: -0.18, spread: 0.3 },
  { symbol: "USDJPY",  bid: 157.842, ask: 157.846, change: 0.41, spread: 0.4 },
  { symbol: "AUDUSD",  bid: 0.66421, ask: 0.66424, change: -0.22, spread: 0.3 },
  { symbol: "XAUUSD",  bid: 2381.20, ask: 2381.55, change: 0.84, spread: 35 },
  { symbol: "XAGUSD",  bid: 30.412,  ask: 30.430,  change: 1.22, spread: 18 },
  { symbol: "BTCUSD",  bid: 67_842.5, ask: 67_851.0, change: 2.14, spread: 8.5 },
  { symbol: "ETHUSD",  bid: 3_421.8, ask: 3_422.4, change: 1.87, spread: 0.6 },
  { symbol: "US100",   bid: 19_910.2, ask: 19_911.1, change: 0.68, spread: 0.9 },
  { symbol: "US30",    bid: 40_182.4, ask: 40_184.0, change: -0.12, spread: 1.6 },
  { symbol: "UK100",   bid: 8_120.4,  ask: 8_121.1, change: 0.22, spread: 0.7 },
  { symbol: "GER40",   bid: 18_420.2, ask: 18_421.6, change: 0.41, spread: 1.4 },
];

export const notifications = [
  { id: 1, type: "success", title: "Position closed", body: "EURUSD BUY 1.5 closed at +$435.00", time: "2m ago" },
  { id: 2, type: "warning", title: "Drawdown approaching limit", body: "Gold Scalper Pro at -5.8% (limit -6%)", time: "18m ago" },
  { id: 3, type: "info",    title: "Strategy started", body: "Nasdaq Trend Rider is live on US100 H4", time: "1h ago" },
  { id: 4, type: "error",   title: "Order rejected", body: "SELL STOP XAUUSD: insufficient margin", time: "3h ago" },
  { id: 5, type: "success", title: "Daily target reached", body: "+1.62% today across 14 trades", time: "5h ago" },
  { id: 6, type: "info",    title: "MT5 reconnected", body: "ICMarkets-Live04 session restored", time: "1d ago" },
];

export const activity = [
  { t: "09:42", text: "Momentum Breakout v3 opened BUY EURUSD 1.5", kind: "trade" },
  { t: "09:38", text: "Risk check passed: exposure 14.2% of equity", kind: "risk" },
  { t: "09:15", text: "Mean Reversion FX closed +$210.40", kind: "profit" },
  { t: "08:50", text: "MT5 session connected — ICMarkets-Live04", kind: "system" },
  { t: "08:31", text: "Gold Scalper Pro paused by risk engine", kind: "warn" },
  { t: "08:02", text: "Nasdaq Trend Rider started on US100 H4", kind: "system" },
];

export const mt5Accounts = [
  { id: "MT5-8842139", broker: "ICMarkets", server: "ICMarkets-Live04", type: "Live", currency: "USD", balance: 128_540.22, status: "Connected" },
  { id: "MT5-3310974", broker: "Pepperstone", server: "Pepperstone-Demo", type: "Demo", currency: "USD", balance: 50_000.00, status: "Connected" },
  { id: "MT5-2245881", broker: "FTMO", server: "FTMO-Server2", type: "Live", currency: "USD", balance: 200_000.00, status: "Disconnected" },
];
