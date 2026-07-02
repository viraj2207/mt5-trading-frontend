import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Wallet, TrendingUp, Gauge, Percent, ShieldAlert, Activity, Bell,
  ArrowUpRight, Plus, Boxes, BarChart3, Clock, ArrowRight,
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";
import { KpiCard } from "@/components/primitives/kpi-card";
import { PnlBadge, Pill, RiskMeter, StatusDot } from "@/components/primitives/indicators";
import { DataTable } from "@/components/primitives/data-table";
import { account, activity, allocation, equityCurve, notifications, orders, pnlBars, positions, strategies, trades } from "@/lib/mock/data";
import { fmtNum, fmtPct, fmtUsd } from "@/lib/format";

export const Route = createFileRoute("/_app/")({
  head: () => ({ meta: [{ title: "Dashboard — Quantix MT5 Algo Terminal" }] }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Trading Dashboard"
        subtitle={`${account.broker} · Account ${account.id} · Leverage 1:${account.leverage}`}
        actions={
          <>
            <Link to="/strategies/new" className="hidden items-center gap-2 rounded-xl border border-border bg-surface-1 px-4 py-2.5 text-sm font-medium hover:bg-surface-2 sm:inline-flex">
              <Plus className="h-4 w-4" /> New Strategy
            </Link>
            <Link to="/live-trading" className="inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90">
              <Activity className="h-4 w-4" /> Trade Now
            </Link>
          </>
        }
      />

      {/* Account KPIs */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="Balance" value={fmtUsd(account.balance)} icon={Wallet} sub="USD" accent="primary" />
        <KpiCard label="Equity"  value={fmtUsd(account.equity)}  icon={TrendingUp} trend={account.dailyPnlPct} accent="profit" />
        <KpiCard label="Free Margin" value={fmtUsd(account.freeMargin)} icon={Gauge} sub={`Used ${fmtUsd(account.margin)}`} />
        <KpiCard label="Margin Level" value={`${fmtNum(account.marginLevel)}%`} icon={Percent} sub="Healthy" accent="profit" />
        <KpiCard label="Daily PnL" value={fmtUsd(account.dailyPnl)} icon={BarChart3} trend={account.dailyPnlPct} accent="profit" />
        <KpiCard label="Max Drawdown" value={fmtPct(account.maxDrawdown)} icon={ShieldAlert} sub="Last 90d" accent="warning" />
      </div>

      {/* Equity curve + side stats */}
      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <SectionHeader
            title="Equity Curve"
            hint="Last 90 days · Balance vs Equity"
            action={
              <div className="flex items-center gap-1 rounded-lg border border-border bg-surface-1 p-1 text-xs">
                {["1D","1W","1M","3M","YTD","All"].map((t, i) => (
                  <button key={t} className={i === 2 ? "rounded-md bg-primary-soft px-2.5 py-1 font-medium" : "rounded-md px-2.5 py-1 text-muted-foreground hover:text-foreground"}>{t}</button>
                ))}
              </div>
            }
          />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equityCurve} margin={{ top: 10, right: 8, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="eqFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="t" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border-strong)", borderRadius: 10, fontSize: 12 }} />
                <Area type="monotone" dataKey="balance" stroke="var(--color-chart-2)" strokeWidth={1.5} fill="transparent" />
                <Area type="monotone" dataKey="equity"  stroke="var(--color-primary)" strokeWidth={2} fill="url(#eqFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <div className="space-y-4">
          <GlassCard>
            <SectionHeader title="Performance" hint="Aggregate across all strategies" />
            <div className="grid grid-cols-2 gap-3">
              <StatBox label="Weekly PnL" value={fmtUsd(account.weeklyPnl)} sub={fmtPct(account.weeklyPnlPct)} good />
              <StatBox label="Monthly PnL" value={fmtUsd(account.monthlyPnl)} sub={fmtPct(account.monthlyPnlPct)} good />
              <StatBox label="Win Rate" value={`${account.winRate}%`} sub="64 / 99" />
              <StatBox label="Profit Factor" value={account.profitFactor.toFixed(2)} sub="Excellent" />
              <StatBox label="Sharpe" value={account.sharpe.toFixed(2)} sub="risk-adj." />
              <StatBox label="Drawdown" value={fmtPct(account.maxDrawdown)} sub="peak-to-trough" warn />
            </div>
          </GlassCard>

          <GlassCard>
            <SectionHeader title="Risk Status" hint="Live exposure monitor" action={<Link to="/risk" className="text-xs text-primary hover:underline">Manage →</Link>} />
            <div className="space-y-4">
              <RiskMeter label="Account Risk" value={28} />
              <RiskMeter label="Daily Loss Limit" value={42} />
              <RiskMeter label="Open Exposure" value={64} />
              <RiskMeter label="Drawdown Used" value={84} />
            </div>
          </GlassCard>
        </div>
      </div>

      {/* PnL bars + Allocation + MT5 status */}
      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard>
          <SectionHeader title="Daily PnL · 14 days" />
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pnlBars} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border-strong)", borderRadius: 10, fontSize: 12 }} />
                <Bar dataKey="pnl" radius={[6, 6, 0, 0]}>
                  {pnlBars.map((b, i) => (
                    <Cell key={i} fill={b.pnl >= 0 ? "var(--color-profit)" : "var(--color-loss)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Portfolio Allocation" hint="By asset class" />
          <div className="flex items-center gap-4">
            <div className="h-44 w-44 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={allocation} dataKey="value" innerRadius={48} outerRadius={76} paddingAngle={3} stroke="var(--color-background)" strokeWidth={2}>
                    {allocation.map((a, i) => <Cell key={i} fill={a.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border-strong)", borderRadius: 10, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              {allocation.map((a) => (
                <div key={a.name} className="flex items-center justify-between gap-2 text-sm">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: a.color }} />
                    <span className="truncate text-foreground/90">{a.name}</span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{a.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="MT5 Connection" hint={account.server} action={<Link to="/mt5-accounts" className="text-xs text-primary hover:underline">Manage →</Link>} />
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-border bg-surface-1 p-3">
              <div className="flex items-center gap-3">
                <div className="bg-profit-soft grid h-10 w-10 place-items-center rounded-xl"><Activity className="h-5 w-5" /></div>
                <div>
                  <div className="text-sm font-semibold">Live connection</div>
                  <div className="text-xs text-muted-foreground">Latency 24ms · Ping stable</div>
                </div>
              </div>
              <StatusDot status="success" label="Online" />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <Mini label="Server" value={account.server} />
              <Mini label="Leverage" value={`1:${account.leverage}`} />
              <Mini label="Currency" value={account.currency} />
              <Mini label="Type" value="Live · Hedging" />
            </div>
            <div className="bg-primary-soft rounded-xl p-3 text-xs">
              <div className="flex items-center gap-2 font-semibold"><ShieldAlert className="h-3.5 w-3.5" /> Risk engine: ACTIVE</div>
              <p className="mt-1 text-muted-foreground">All strategies running under guardrails (max -2% / day).</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Active strategies + positions */}
      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <SectionHeader
            title="Active Strategies"
            action={<Link to="/strategies" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">View all <ArrowRight className="h-3 w-3" /></Link>}
          />
          <DataTable
            rows={strategies.slice(0, 5)}
            columns={[
              { key: "name", header: "Strategy", cell: (s) => (
                <Link to="/strategies/$id" params={{ id: s.id }} className="group flex items-center gap-3">
                  <div className="bg-primary-soft grid h-9 w-9 place-items-center rounded-lg"><Boxes className="h-4 w-4" /></div>
                  <div className="min-w-0">
                    <div className="truncate font-medium group-hover:text-primary">{s.name}</div>
                    <div className="text-xs text-muted-foreground">{s.symbol} · {s.tf} · {s.mode}</div>
                  </div>
                </Link>
              )},
              { key: "status", header: "Status", cell: (s) => <Pill tone={s.status === "RUNNING" ? "profit" : s.status === "PAUSED" ? "warning" : s.status === "BACKTESTING" ? "primary" : "default"}>{s.status}</Pill> },
              { key: "trades", header: "Trades", cell: (s) => <span className="font-mono">{s.trades}</span>, className: "text-right" },
              { key: "win", header: "Win %", cell: (s) => <span className="font-mono">{s.winRate}%</span>, className: "text-right" },
              { key: "pnl", header: "PnL", cell: (s) => <PnlBadge value={s.pnl} />, className: "text-right" },
            ]}
          />
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Open Positions" action={<Link to="/positions" className="text-xs text-primary hover:underline">All →</Link>} />
          <div className="space-y-2">
            {positions.slice(0, 4).map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-xl border border-border bg-surface-1 px-3 py-2.5">
                <div className="flex items-center gap-3">
                  <Pill tone={p.side === "BUY" ? "profit" : "loss"}>{p.side}</Pill>
                  <div>
                    <div className="font-mono text-sm font-semibold">{p.symbol}</div>
                    <div className="text-[11px] text-muted-foreground">{p.volume} lot · @ {p.open}</div>
                  </div>
                </div>
                <PnlBadge value={p.pnl} />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Latest trades + pending orders + notifications + activity */}
      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <SectionHeader title="Latest Trades" action={<Link to="/history" className="text-xs text-primary hover:underline">History →</Link>} />
          <DataTable
            dense
            rows={trades.slice(0, 7)}
            columns={[
              { key: "sym", header: "Symbol", cell: (t) => <span className="font-mono font-semibold">{t.symbol}</span> },
              { key: "side", header: "Side", cell: (t) => <Pill tone={t.side === "BUY" ? "profit" : "loss"}>{t.side}</Pill> },
              { key: "vol", header: "Vol", cell: (t) => <span className="font-mono">{t.volume}</span> },
              { key: "strat", header: "Strategy", cell: (t) => <span className="text-muted-foreground">{t.strategy}</span> },
              { key: "time", header: "Closed", cell: (t) => <span className="font-mono text-xs text-muted-foreground">{t.closedAt}</span> },
              { key: "pnl", header: "PnL", cell: (t) => <PnlBadge value={t.pnl} />, className: "text-right" },
            ]}
          />
        </GlassCard>

        <div className="space-y-4">
          <GlassCard>
            <SectionHeader title="Pending Orders" action={<Link to="/orders" className="text-xs text-primary hover:underline">All →</Link>} />
            <div className="space-y-2">
              {orders.map((o) => (
                <div key={o.id} className="flex items-center justify-between rounded-xl border border-border bg-surface-1 px-3 py-2.5 text-sm">
                  <div>
                    <div className="font-mono font-semibold">{o.symbol}</div>
                    <div className="text-[11px] text-muted-foreground">{o.type} · {o.volume} @ {o.price}</div>
                  </div>
                  <span className="text-[11px] text-muted-foreground">{o.placed}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <SectionHeader title="Recent Notifications" action={<Link to="/notifications" className="text-xs text-primary hover:underline">All →</Link>} />
            <div className="space-y-2">
              {notifications.slice(0, 4).map((n) => (
                <div key={n.id} className="flex gap-3 rounded-xl border border-border bg-surface-1 p-3">
                  <div className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${n.type === "success" ? "bg-profit" : n.type === "warning" ? "bg-warning" : n.type === "error" ? "bg-loss" : "bg-primary"}`} />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{n.title}</div>
                    <div className="truncate text-xs text-muted-foreground">{n.body}</div>
                    <div className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      <GlassCard>
        <SectionHeader title="Trading Activity" hint="Last events on this account" />
        <ol className="relative space-y-0 border-l border-border pl-5">
          {activity.map((a, i) => (
            <li key={i} className="relative py-3">
              <span className="absolute -left-[26px] top-4 grid h-4 w-4 place-items-center rounded-full border border-border bg-surface-1">
                <span className={`h-1.5 w-1.5 rounded-full ${a.kind === "profit" ? "bg-profit" : a.kind === "warn" ? "bg-warning" : a.kind === "trade" ? "bg-primary" : "bg-muted-foreground"}`} />
              </span>
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm">{a.text}</div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground"><Clock className="h-3 w-3" /> {a.t}</div>
              </div>
            </li>
          ))}
        </ol>
      </GlassCard>
    </div>
  );
}

function StatBox({ label, value, sub, good, warn }: { label: string; value: string; sub?: string; good?: boolean; warn?: boolean }) {
  return (
    <div className="rounded-xl border border-border bg-surface-1 p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-mono text-base font-semibold">{value}</div>
      {sub && <div className={`text-[11px] ${good ? "text-profit" : warn ? "text-warning" : "text-muted-foreground"}`}>{sub}</div>}
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-1 p-2.5">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 truncate font-mono text-sm">{value}</div>
    </div>
  );
}
