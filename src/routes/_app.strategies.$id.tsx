import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Play, Pause, Square, Edit3, Trash2 } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";
import { PnlBadge, Pill, RiskMeter } from "@/components/primitives/indicators";
import { DataTable } from "@/components/primitives/data-table";
import { equityCurve, strategies, trades } from "@/lib/mock/data";

export const Route = createFileRoute("/_app/strategies/$id")({
  head: () => ({ meta: [{ title: "Strategy Details — Quantix" }] }),
  component: StrategyDetails,
});

function StrategyDetails() {
  const { id } = useParams({ from: "/_app/strategies/$id" });
  const s = strategies.find((x) => x.id === id) ?? strategies[0];
  return (
    <div className="space-y-6">
      <Link to="/strategies" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to strategies
      </Link>
      <PageHeader
        title={s.name}
        subtitle={`${s.symbol} · ${s.tf} · ${s.mode} · #${s.id}`}
        actions={
          <>
            <Pill tone={s.status === "RUNNING" ? "profit" : "warning"}>{s.status}</Pill>
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-1 px-3 py-2 text-sm hover:bg-surface-2"><Pause className="h-4 w-4" /> Pause</button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-1 px-3 py-2 text-sm hover:bg-surface-2"><Square className="h-4 w-4" /> Stop</button>
            <Link to="/strategies/$id/edit" params={{ id: s.id }} className="inline-flex items-center gap-2 rounded-xl gradient-primary px-3 py-2 text-sm font-semibold text-primary-foreground"><Edit3 className="h-4 w-4" /> Edit</Link>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Net PnL", <PnlBadge key="p" value={s.pnl} />],
          ["Trades", <span key="t" className="font-mono text-2xl">{s.trades}</span>],
          ["Win Rate", <span key="w" className="font-mono text-2xl">{s.winRate}%</span>],
          ["Sharpe", <span key="s" className="font-mono text-2xl">{s.sharpe}</span>],
        ].map(([l, v], i) => (
          <GlassCard key={i}>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{l}</div>
            <div className="mt-2">{v}</div>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <SectionHeader title="Equity Curve" hint="Strategy P&L over time" />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equityCurve}>
                <defs>
                  <linearGradient id="sd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="t" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border-strong)", borderRadius: 10 }} />
                <Area type="monotone" dataKey="equity" stroke="var(--color-primary)" strokeWidth={2} fill="url(#sd)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Strategy Parameters" />
          <dl className="space-y-3 text-sm">
            {[
              ["Symbol", s.symbol], ["Timeframe", s.tf], ["Mode", s.mode],
              ["Max Lot Size", "1.50"], ["Stop Loss", "30 pips"], ["Take Profit", "80 pips"],
              ["Trailing Stop", "Enabled"], ["Risk per trade", "1.0%"], ["Max open trades", "3"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between border-b border-border/60 pb-2">
                <dt className="text-muted-foreground">{k}</dt><dd className="font-mono">{v}</dd>
              </div>
            ))}
          </dl>
        </GlassCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard>
          <SectionHeader title="Risk Profile" />
          <div className="space-y-4">
            <RiskMeter label="Capital at risk" value={32} />
            <RiskMeter label="Drawdown used" value={42} />
            <RiskMeter label="Daily loss limit" value={18} />
          </div>
        </GlassCard>
        <GlassCard className="xl:col-span-2">
          <SectionHeader title="Recent Trades" />
          <DataTable
            dense
            rows={trades.slice(0, 8)}
            columns={[
              { key: "id", header: "ID", cell: (t) => <span className="font-mono text-xs text-muted-foreground">{t.id}</span> },
              { key: "sym", header: "Symbol", cell: (t) => <span className="font-mono font-semibold">{t.symbol}</span> },
              { key: "side", header: "Side", cell: (t) => <Pill tone={t.side === "BUY" ? "profit" : "loss"}>{t.side}</Pill> },
              { key: "vol", header: "Vol", cell: (t) => <span className="font-mono">{t.volume}</span> },
              { key: "time", header: "Time", cell: (t) => <span className="text-xs text-muted-foreground">{t.closedAt}</span> },
              { key: "pnl", header: "PnL", cell: (t) => <PnlBadge value={t.pnl} />, className: "text-right" },
            ]}
          />
        </GlassCard>
      </div>

      <GlassCard>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="font-semibold text-loss">Danger zone</div>
            <p className="text-sm text-muted-foreground">Stopping or deleting this strategy will close all open positions it manages.</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl bg-loss-soft px-3 py-2 text-sm font-medium text-loss hover:bg-loss/20"><Trash2 className="h-4 w-4" /> Delete strategy</button>
        </div>
      </GlassCard>
    </div>
  );
}
