# MT5 Algorithmic Trading Platform — Build Plan

A premium, dark, production-grade trading UI inspired by TradingView / Bybit / MT5. This is a **frontend-only design build** (no real MT5 connection, no backend). All data is realistic mock data so every screen feels alive. Lovable Cloud is **not** enabled — say the word if you want real auth, persistence, or live MT5 bridging later.

## Design System (foundation, built first)

- Background `#0D1117`, surface tiers (`#0F1620`, `#131C2A`), primary `#3B82F6`, profit `#10B981`, loss `#EF4444`, warning `#F59E0B`
- Glassmorphism cards (`backdrop-blur`, subtle border, inner highlight), 12–16px radii
- Typography: Inter (UI) + JetBrains Mono (numbers/prices)
- Tokens defined in `src/styles.css` via `@theme inline` + oklch, custom utilities (`glass`, `kpi-up`, `kpi-down`, `ticker`)
- Reusable primitives: `KpiCard`, `GlassCard`, `RiskMeter`, `Sparkline`, `PnlBadge`, `StatusDot`, `DataTable`, `MiniChart`, `EmptyState`, `Skeleton`
- Recharts for performance/equity/allocation charts

## App Shell

- Collapsible left sidebar (icon-rail collapse) with 13 nav items
- Top bar: global search, account selector, MT5 connection indicator (pulse), notifications popover, theme toggle, user avatar menu
- Smooth route transitions, scroll restoration

## Routes (all under TanStack file-based routing)

Auth (pathless, no shell):
- `/splash`, `/login`, `/register`, `/forgot-password`

Authenticated layout (`_app`):
- `/` Dashboard — every KPI listed (balance, equity, margin, margin level, daily/weekly/monthly PnL, win rate, profit factor, max drawdown), active strategies, MT5 status, risk status, latest trades, open positions, pending orders, allocation donut, notifications, equity curve, activity timeline
- `/strategies` list, `/strategies/$id` details, `/strategies/new` + `/strategies/$id/edit` builder
- `/paper-trading`, `/live-trading`
- `/risk` Risk Management (limits, exposure, drawdown meters)
- `/analytics` Analytics dashboard
- `/history` Trade History, `/positions` Open Positions, `/orders` Pending Orders
- `/mt5-accounts` connection + add-account flow
- `/market-watch` symbols grid + depth
- `/notifications`
- `/profile`, `/settings`, `/security` (2FA)

Errors:
- `404` (root notFound), `/server-error` demo

## Mock Data Layer

`src/lib/mock/` — strategies, trades, positions, orders, equity series, symbols, notifications. Deterministic seed so charts and tables look real.

## Technical Notes

- TanStack Start + Tailwind v4 + shadcn (heavily restyled)
- All colors via semantic tokens — no hardcoded hex in components
- Recharts for charts, lucide-react for icons (already installed)
- `sonner` for toasts, shadcn Dialog for confirmations
- SEO `head()` per route, sitemap.xml + robots.txt at the end

## On the ZIP request

I can't email or attach a zip from here — but **every file is in your project** and Lovable has a built-in **GitHub export / Download ZIP** option in the top-right project menu. I'll point you there when the build is done.

## Delivery order

1. Design system + tokens + primitives
2. App shell (sidebar + topbar) + mock data
3. Dashboard (the flagship screen)
4. Strategies suite + Paper/Live trading
5. Positions / Orders / History / Market Watch
6. Risk / Analytics / Notifications
7. MT5 Accounts / Profile / Settings / Security
8. Auth screens + Splash
9. 404 / 500 + sitemap/robots + polish pass

Approve and I'll start with the design system and shell.
