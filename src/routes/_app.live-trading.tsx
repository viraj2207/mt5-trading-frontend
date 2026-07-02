import { createFileRoute } from "@tanstack/react-router";
import { Activity, ShieldAlert, Zap } from "lucide-react";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";
import { KpiCard } from "@/components/primitives/kpi-card";
import { PnlBadge, Pill, StatusDot } from "@/components/primitives/indicators";
import { DataTable } from "@/components/primitives/data-table";
import { account, positions, strategies } from "@/lib/mock/data";
import { fmtUsd } from "@/lib/format";

export const Route = createFileRoute("/_app/live-trading")({
  head: () => ({ meta: [{ title: "Live Trading — Quantix" }] }),
  component: LiveTrading,
});

function LiveTrading() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Live Trading"
        subtitle="Real-money execution on connected MT5 accounts"
        actions={<StatusDot status="success" label="Markets open · NYSE" />}
      />

      <div className="bg-loss-soft flex items-start gap-3 rounded-2xl p-4">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
        <div className="text-sm">
          <div className="font-semibold">Live capital is at risk</div>
          <div className="text-loss/80">All trades execute against your MT5 broker account in real time. Risk engine guardrails are active.</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <KpiCard label="Live Equity" value={fmtUsd(account.equity)} icon={Activity} trend={account.dailyPnlPct} accent="profit" />
        <KpiCard label="Open Positions" value={positions.length.toString()} accent="primary" />
        <KpiCard label="Live Strategies" value={strategies.filter(s => s.mode === "Live").length.toString()} />
        <KpiCard label="Avg Latency" value="24ms" icon={Zap} sub="Excellent" accent="profit" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <GlassCard>
          <SectionHeader title="Quick Order Ticket" hint="Manual override" />
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <label className="block"><span className="text-xs text-muted-foreground">Symbol</span>
                <input defaultValue="EURUSD" className="mt-1.5 h-10 w-full rounded-lg border border-border bg-surface-1 px-3 font-mono text-sm" /></label>
              <label className="block"><span className="text-xs text-muted-foreground">Volume (lots)</span>
                <input defaultValue="0.10" className="mt-1.5 h-10 w-full rounded-lg border border-border bg-surface-1 px-3 font-mono text-sm" /></label>
              <label className="block"><span className="text-xs text-muted-foreground">Stop Loss</span>
                <input placeholder="—" className="mt-1.5 h-10 w-full rounded-lg border border-border bg-surface-1 px-3 font-mono text-sm" /></label>
              <label className="block"><span className="text-xs text-muted-foreground">Take Profit</span>
                <input placeholder="—" className="mt-1.5 h-10 w-full rounded-lg border border-border bg-surface-1 px-3 font-mono text-sm" /></label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button className="rounded-xl gradient-profit px-4 py-3 font-semibold text-profit-foreground shadow-glow">BUY · 1.08714</button>
              <button className="rounded-xl gradient-loss px-4 py-3 font-semibold text-loss-foreground shadow-glow">SELL · 1.08712</button>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Live Strategies" />
          <DataTable
            rows={strategies.filter(s => s.mode === "Live")}
            dense
            columns={[
              { key: "n", header: "Strategy", cell: (s) => <span className="font-medium">{s.name}</span> },
              { key: "sym", header: "Symbol", cell: (s) => <span className="font-mono">{s.symbol}</span> },
              { key: "st", header: "Status", cell: (s) => <Pill tone="profit">{s.status}</Pill> },
              { key: "pnl", header: "PnL", cell: (s) => <PnlBadge value={s.pnl} />, className: "text-right" },
            ]}
          />
        </GlassCard>
      </div>

      <GlassCard>
        <SectionHeader title="Open Positions (Live)" />
        <DataTable
          rows={positions}
          columns={[
            { key: "id", header: "ID", cell: (p) => <span className="font-mono text-xs text-muted-foreground">{p.id}</span> },
            { key: "sym", header: "Symbol", cell: (p) => <span className="font-mono font-semibold">{p.symbol}</span> },
            { key: "side", header: "Side", cell: (p) => <Pill tone={p.side === "BUY" ? "profit" : "loss"}>{p.side}</Pill> },
            { key: "vol", header: "Volume", cell: (p) => <span className="font-mono">{p.volume}</span> },
            { key: "open", header: "Open", cell: (p) => <span className="font-mono">{p.open}</span> },
            { key: "cur", header: "Current", cell: (p) => <span className="font-mono">{p.current}</span> },
            { key: "sl", header: "SL", cell: (p) => <span className="font-mono text-muted-foreground">{p.sl}</span> },
            { key: "tp", header: "TP", cell: (p) => <span className="font-mono text-muted-foreground">{p.tp}</span> },
            { key: "pnl", header: "PnL", cell: (p) => <PnlBadge value={p.pnl} />, className: "text-right" },
            { key: "act", header: "", cell: () => <button className="rounded-md bg-loss-soft px-2 py-1 text-xs font-medium hover:bg-loss/20">Close</button>, className: "text-right" },
          ]}
        />
      </GlassCard>
    </div>
  );
}
