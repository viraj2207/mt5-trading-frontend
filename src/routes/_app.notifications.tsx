import { createFileRoute } from "@tanstack/react-router";
import { CheckCheck } from "lucide-react";
import { GlassCard, PageHeader } from "@/components/primitives/glass-card";
import { notifications } from "@/lib/mock/data";

export const Route = createFileRoute("/_app/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Quantix" }] }),
  component: Notifs,
});

function Notifs() {
  return (
    <div className="space-y-6">
      <PageHeader title="Notifications" subtitle="Trade alerts, risk events, and system messages"
        actions={<button className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-1 px-3 py-2 text-sm hover:bg-surface-2"><CheckCheck className="h-4 w-4" /> Mark all read</button>}
      />

      <GlassCard>
        <div className="divide-y divide-border">
          {[...notifications, ...notifications].map((n, i) => (
            <div key={i} className="flex gap-3 py-4 first:pt-0 last:pb-0">
              <div className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${n.type === "success" ? "bg-profit" : n.type === "warning" ? "bg-warning" : n.type === "error" ? "bg-loss" : "bg-primary"}`} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-medium">{n.title}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{n.time}</div>
                </div>
                <div className="mt-0.5 text-sm text-muted-foreground">{n.body}</div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
