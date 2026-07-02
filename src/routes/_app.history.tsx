import { createFileRoute } from "@tanstack/react-router";
import { Download, Filter } from "lucide-react";
import { GlassCard, PageHeader } from "@/components/primitives/glass-card";
import { DataTable } from "@/components/primitives/data-table";
import { PnlBadge, Pill } from "@/components/primitives/indicators";
import { trades } from "@/lib/mock/data";

export const Route = createFileRoute("/_app/history")({
  head: () => ({ meta: [{ title: "Trade History — Quantix" }] }),
  component: History,
});

function History() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Trade History"
        subtitle="Every closed trade across paper and live accounts"
        actions={
          <>
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-1 px-3 py-2 text-sm hover:bg-surface-2"><Filter className="h-4 w-4" /> Filters</button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-1 px-3 py-2 text-sm hover:bg-surface-2"><Download className="h-4 w-4" /> Export CSV</button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {[
          ["Total Trades", "1,284"], ["Wins", "832"], ["Losses", "452"], ["Total PnL", "+$42,108"], ["Avg PnL", "+$32.79"],
        ].map(([l, v]) => (
          <div key={l} className="glass rounded-xl p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
            <div className="mt-1 font-mono text-lg font-semibold">{v}</div>
          </div>
        ))}
      </div>

      <GlassCard padded={false}>
        <div className="p-3">
          <DataTable
            rows={trades}
            columns={[
              { key: "id", header: "Ticket", cell: (t) => <span className="font-mono text-xs text-muted-foreground">{t.id}</span> },
              { key: "sym", header: "Symbol", cell: (t) => <span className="font-mono font-semibold">{t.symbol}</span> },
              { key: "side", header: "Side", cell: (t) => <Pill tone={t.side === "BUY" ? "profit" : "loss"}>{t.side}</Pill> },
              { key: "vol", header: "Volume", cell: (t) => <span className="font-mono">{t.volume}</span> },
              { key: "open", header: "Open", cell: (t) => <span className="font-mono">{t.open}</span> },
              { key: "close", header: "Close", cell: (t) => <span className="font-mono">{t.close}</span> },
              { key: "strat", header: "Strategy", cell: (t) => <span className="text-muted-foreground">{t.strategy}</span> },
              { key: "time", header: "Closed", cell: (t) => <span className="font-mono text-xs text-muted-foreground">{t.closedAt}</span> },
              { key: "pnl", header: "PnL", cell: (t) => <PnlBadge value={t.pnl} />, className: "text-right" },
            ]}
          />
        </div>
      </GlassCard>
    </div>
  );
}
