import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, TrendingUp, Percent, Target } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";
import { KpiCard } from "@/components/primitives/kpi-card";
import { equityCurve, pnlBars, account } from "@/lib/mock/data";
import { fmtPct, fmtUsd } from "@/lib/format";

export const Route = createFileRoute("/_app/analytics")({
  head: () => ({ meta: [{ title: "Analytics — Quantix" }] }),
  component: Analytics,
});

const monthly = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m, i) => ({
  m, pnl: Math.round((Math.sin(i / 2) * 4800) + (i * 540) + (i % 4 === 0 ? -1200 : 800)),
}));

function Analytics() {
  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" subtitle="Deep performance insights across all strategies and accounts" />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <KpiCard label="Total PnL · 90d" value={fmtUsd(21_902)} icon={TrendingUp} trend={16.6} accent="profit" />
        <KpiCard label="Win Rate" value={`${account.winRate}%`} icon={Percent} accent="primary" />
        <KpiCard label="Profit Factor" value={account.profitFactor.toFixed(2)} icon={Target} accent="profit" />
        <KpiCard label="Sharpe Ratio" value={account.sharpe.toFixed(2)} icon={BarChart3} accent="warning" />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <SectionHeader title="Cumulative PnL" />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equityCurve}>
                <defs><linearGradient id="an" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--color-chart-2)" stopOpacity={0.5} /><stop offset="100%" stopColor="var(--color-chart-2)" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="t" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border-strong)", borderRadius: 10 }} />
                <Area type="monotone" dataKey="equity" stroke="var(--color-chart-2)" strokeWidth={2} fill="url(#an)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Best Symbols" />
          <div className="space-y-3">
            {[
              ["EURUSD", "+12.4%", 84],
              ["US100",  "+18.9%", 96],
              ["XAUUSD", "+6.2%",  62],
              ["GBPUSD", "+4.1%",  48],
              ["BTCUSD", "+8.7%",  72],
            ].map(([s, p, w]) => (
              <div key={s as string}>
                <div className="mb-1 flex items-center justify-between text-sm"><span className="font-mono font-semibold">{s}</span><span className="text-profit font-mono">{p}</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-2"><div className="h-full gradient-primary" style={{ width: `${w}%` }} /></div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <GlassCard>
          <SectionHeader title="Monthly PnL" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="m" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border-strong)", borderRadius: 10 }} />
                <Bar dataKey="pnl" radius={[6, 6, 0, 0]}>
                  {monthly.map((d, i) => <Cell key={i} fill={d.pnl >= 0 ? "var(--color-profit)" : "var(--color-loss)"} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Win/Loss Distribution · Last 14d" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={pnlBars}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border-strong)", borderRadius: 10 }} />
                <Line type="monotone" dataKey="pnl" stroke="var(--color-primary)" strokeWidth={2} dot={{ r: 3, fill: "var(--color-primary)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <SectionHeader title="Drawdown Profile" />
        <div className="grid gap-3 md:grid-cols-3">
          {[["Current DD", fmtPct(-2.4)], ["Avg DD", fmtPct(-3.1)], ["Max DD", fmtPct(account.maxDrawdown)]].map(([l, v]) => (
            <div key={l} className="rounded-xl border border-border bg-surface-1 p-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
              <div className="mt-1 font-mono text-2xl text-loss">{v}</div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
