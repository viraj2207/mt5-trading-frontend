import { createFileRoute } from "@tanstack/react-router";
import { FlaskConical, Play, RotateCcw } from "lucide-react";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";
import { KpiCard } from "@/components/primitives/kpi-card";
import { DataTable } from "@/components/primitives/data-table";
import { PnlBadge, Pill } from "@/components/primitives/indicators";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { equityCurve, trades, strategies } from "@/lib/mock/data";
import { fmtUsd } from "@/lib/format";

export const Route = createFileRoute("/_app/paper-trading")({
  head: () => ({ meta: [{ title: "Paper Trading — Quantix" }] }),
  component: PaperTrading,
});

function PaperTrading() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Paper Trading"
        subtitle="Risk-free simulation environment · Virtual $50,000 sandbox"
        actions={
          <>
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-1 px-3 py-2 text-sm hover:bg-surface-2"><RotateCcw className="h-4 w-4" /> Reset</button>
            <button className="inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow"><Play className="h-4 w-4" /> Run Backtest</button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <KpiCard label="Sandbox Balance" value={fmtUsd(52_410)} icon={FlaskConical} trend={4.82} accent="primary" />
        <KpiCard label="Open Positions" value="6" accent="profit" />
        <KpiCard label="Strategies running" value="3" />
        <KpiCard label="Backtests today" value="14" accent="warning" />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <SectionHeader title="Paper Equity Curve" hint="Last 90 simulated days" />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equityCurve}>
                <defs><linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--color-chart-5)" stopOpacity={0.5} /><stop offset="100%" stopColor="var(--color-chart-5)" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="t" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border-strong)", borderRadius: 10 }} />
                <Area type="monotone" dataKey="equity" stroke="var(--color-chart-5)" strokeWidth={2} fill="url(#pf)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Paper Strategies" />
          <div className="space-y-2">
            {strategies.filter(s => s.mode === "Paper").map((s) => (
              <div key={s.id} className="rounded-xl border border-border bg-surface-1 p-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">{s.name}</div>
                  <Pill tone={s.status === "RUNNING" ? "profit" : "warning"}>{s.status}</Pill>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{s.trades} trades · {s.winRate}% wins</span>
                  <PnlBadge value={s.pnl} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <SectionHeader title="Simulated Trades" />
        <DataTable
          rows={trades.slice(0, 10)}
          columns={[
            { key: "id", header: "ID", cell: (t) => <span className="font-mono text-xs text-muted-foreground">{t.id}</span> },
            { key: "sym", header: "Symbol", cell: (t) => <span className="font-mono font-semibold">{t.symbol}</span> },
            { key: "side", header: "Side", cell: (t) => <Pill tone={t.side === "BUY" ? "profit" : "loss"}>{t.side}</Pill> },
            { key: "vol", header: "Vol", cell: (t) => <span className="font-mono">{t.volume}</span> },
            { key: "strat", header: "Strategy", cell: (t) => t.strategy },
            { key: "time", header: "Time", cell: (t) => <span className="text-xs text-muted-foreground">{t.closedAt}</span> },
            { key: "pnl", header: "PnL", cell: (t) => <PnlBadge value={t.pnl} />, className: "text-right" },
          ]}
        />
      </GlassCard>
    </div>
  );
}
