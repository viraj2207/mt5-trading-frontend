import { createFileRoute } from "@tanstack/react-router";
import { Star, Search } from "lucide-react";
import { GlassCard, PageHeader } from "@/components/primitives/glass-card";
import { DataTable } from "@/components/primitives/data-table";
import { PnlBadge } from "@/components/primitives/indicators";
import { symbols } from "@/lib/mock/data";

export const Route = createFileRoute("/_app/market-watch")({
  head: () => ({ meta: [{ title: "Market Watch — Quantix" }] }),
  component: MarketWatch,
});

function MarketWatch() {
  return (
    <div className="space-y-6">
      <PageHeader title="Market Watch" subtitle="Live quotes across watchlist symbols" />

      <GlassCard padded={false}>
        <div className="border-b border-border p-3">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search symbol…" className="h-10 w-full rounded-lg border border-border bg-surface-1 pl-9 pr-3 text-sm focus:border-primary focus:outline-none" />
          </div>
        </div>
        <div className="p-3">
          <DataTable
            dense
            rows={symbols}
            columns={[
              { key: "star", header: "", cell: () => <Star className="h-3.5 w-3.5 text-warning" /> },
              { key: "sym", header: "Symbol", cell: (s) => <span className="font-mono font-semibold">{s.symbol}</span> },
              { key: "bid", header: "Bid", cell: (s) => <span className="font-mono text-loss">{s.bid}</span>, className: "text-right" },
              { key: "ask", header: "Ask", cell: (s) => <span className="font-mono text-profit">{s.ask}</span>, className: "text-right" },
              { key: "spread", header: "Spread", cell: (s) => <span className="font-mono text-muted-foreground">{s.spread}</span>, className: "text-right" },
              { key: "chg", header: "Change", cell: (s) => <PnlBadge pct={s.change} />, className: "text-right" },
              { key: "act", header: "", cell: () => (
                <div className="flex items-center justify-end gap-1.5">
                  <button className="rounded-md bg-profit-soft px-2.5 py-1 text-xs font-medium hover:bg-profit/20">BUY</button>
                  <button className="rounded-md bg-loss-soft px-2.5 py-1 text-xs font-medium hover:bg-loss/20">SELL</button>
                </div>
              ), className: "text-right" },
            ]}
          />
        </div>
      </GlassCard>
    </div>
  );
}
