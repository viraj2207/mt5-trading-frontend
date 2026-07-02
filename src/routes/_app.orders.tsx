import { createFileRoute } from "@tanstack/react-router";
import { Plus, X } from "lucide-react";
import { GlassCard, PageHeader } from "@/components/primitives/glass-card";
import { DataTable } from "@/components/primitives/data-table";
import { Pill } from "@/components/primitives/indicators";
import { orders } from "@/lib/mock/data";

export const Route = createFileRoute("/_app/orders")({
  head: () => ({ meta: [{ title: "Pending Orders — Quantix" }] }),
  component: Orders,
});

function Orders() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Pending Orders"
        subtitle="Limit and stop orders waiting to be triggered"
        actions={<button className="inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow"><Plus className="h-4 w-4" /> New Order</button>}
      />

      <GlassCard padded={false}>
        <div className="p-3">
          <DataTable
            rows={orders}
            empty="No pending orders"
            columns={[
              { key: "id", header: "ID", cell: (o) => <span className="font-mono text-xs text-muted-foreground">{o.id}</span> },
              { key: "sym", header: "Symbol", cell: (o) => <span className="font-mono font-semibold">{o.symbol}</span> },
              { key: "type", header: "Type", cell: (o) => <Pill tone={o.side === "BUY" ? "profit" : "loss"}>{o.type}</Pill> },
              { key: "vol", header: "Volume", cell: (o) => <span className="font-mono">{o.volume}</span> },
              { key: "price", header: "Price", cell: (o) => <span className="font-mono">{o.price}</span> },
              { key: "sl", header: "SL", cell: (o) => <span className="font-mono text-muted-foreground">{o.sl}</span> },
              { key: "tp", header: "TP", cell: (o) => <span className="font-mono text-muted-foreground">{o.tp}</span> },
              { key: "placed", header: "Placed", cell: (o) => <span className="text-xs text-muted-foreground">{o.placed}</span> },
              { key: "act", header: "", cell: () => <button className="inline-flex items-center gap-1 rounded-md bg-loss-soft px-2 py-1 text-xs font-medium hover:bg-loss/20"><X className="h-3 w-3" /> Cancel</button>, className: "text-right" },
            ]}
          />
        </div>
      </GlassCard>
    </div>
  );
}
