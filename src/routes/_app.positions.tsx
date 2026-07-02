import { createFileRoute } from "@tanstack/react-router";
import { X } from "lucide-react";
import { GlassCard, PageHeader } from "@/components/primitives/glass-card";
import { DataTable } from "@/components/primitives/data-table";
import { PnlBadge, Pill } from "@/components/primitives/indicators";
import { positions } from "@/lib/mock/data";

export const Route = createFileRoute("/_app/positions")({
  head: () => ({ meta: [{ title: "Open Positions — Quantix" }] }),
  component: Positions,
});

function Positions() {
  const totalPnl = positions.reduce((a, p) => a + p.pnl, 0);
  return (
    <div className="space-y-6">
      <PageHeader title="Open Positions" subtitle={`${positions.length} active · Total floating P/L `} actions={<PnlBadge value={totalPnl} className="text-base" />} />

      <GlassCard padded={false}>
        <div className="p-3">
          <DataTable
            rows={positions}
            columns={[
              { key: "id", header: "Ticket", cell: (p) => <span className="font-mono text-xs text-muted-foreground">{p.id}</span> },
              { key: "sym", header: "Symbol", cell: (p) => <span className="font-mono font-semibold">{p.symbol}</span> },
              { key: "side", header: "Side", cell: (p) => <Pill tone={p.side === "BUY" ? "profit" : "loss"}>{p.side}</Pill> },
              { key: "vol", header: "Volume", cell: (p) => <span className="font-mono">{p.volume}</span> },
              { key: "open", header: "Open", cell: (p) => <span className="font-mono">{p.open}</span> },
              { key: "cur", header: "Current", cell: (p) => <span className="font-mono">{p.current}</span> },
              { key: "sl", header: "SL", cell: (p) => <span className="font-mono text-muted-foreground">{p.sl}</span> },
              { key: "tp", header: "TP", cell: (p) => <span className="font-mono text-muted-foreground">{p.tp}</span> },
              { key: "pips", header: "Pips", cell: (p) => <span className={`font-mono ${p.pnlPips >= 0 ? "text-profit" : "text-loss"}`}>{p.pnlPips}</span> },
              { key: "pnl", header: "PnL", cell: (p) => <PnlBadge value={p.pnl} />, className: "text-right" },
              { key: "act", header: "", cell: () => <button className="inline-flex items-center gap-1 rounded-md bg-loss-soft px-2 py-1 text-xs font-medium hover:bg-loss/20"><X className="h-3 w-3" /> Close</button>, className: "text-right" },
            ]}
          />
        </div>
      </GlassCard>
    </div>
  );
}
