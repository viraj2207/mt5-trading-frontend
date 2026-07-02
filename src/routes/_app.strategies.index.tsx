import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Search, Boxes, Play, Pause, Square, Copy, Settings2 } from "lucide-react";
import { GlassCard, PageHeader } from "@/components/primitives/glass-card";
import { PnlBadge, Pill } from "@/components/primitives/indicators";
import { strategies } from "@/lib/mock/data";

export const Route = createFileRoute("/_app/strategies/")({
  head: () => ({ meta: [{ title: "Strategies — Quantix" }] }),
  component: StrategiesPage,
});

function StrategiesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Trading Strategies"
        subtitle="Algorithmic bots running across your MT5 accounts"
        actions={
          <Link to="/strategies/new" className="inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90">
            <Plus className="h-4 w-4" /> Create Strategy
          </Link>
        }
      />

      <GlassCard padded={false} className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 border-b border-border p-3">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search strategies…" className="h-10 w-full rounded-lg border border-border bg-surface-1 pl-9 pr-3 text-sm focus:border-primary focus:outline-none" />
          </div>
          {["All","Running","Paused","Backtesting","Live","Paper"].map((t, i) => (
            <button key={t} className={i === 0 ? "rounded-lg bg-primary-soft px-3 py-2 text-xs font-medium" : "rounded-lg border border-border bg-surface-1 px-3 py-2 text-xs text-muted-foreground hover:text-foreground"}>{t}</button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 xl:grid-cols-3">
          {strategies.map((s) => (
            <Link key={s.id} to="/strategies/$id" params={{ id: s.id }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface-1 p-5 transition hover:border-primary/40 hover:shadow-glow">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="bg-primary-soft grid h-10 w-10 place-items-center rounded-xl"><Boxes className="h-5 w-5" /></div>
                  <div className="min-w-0">
                    <div className="truncate font-semibold group-hover:text-primary">{s.name}</div>
                    <div className="text-xs text-muted-foreground">{s.symbol} · {s.tf} · {s.mode}</div>
                  </div>
                </div>
                <Pill tone={s.status === "RUNNING" ? "profit" : s.status === "PAUSED" ? "warning" : s.status === "BACKTESTING" ? "primary" : "default"}>{s.status}</Pill>
              </div>
              <div className="my-4 grid grid-cols-3 gap-2 text-center">
                <Stat label="PnL" value={<PnlBadge value={s.pnl} />} />
                <Stat label="Win" value={<span className="font-mono text-sm">{s.winRate}%</span>} />
                <Stat label="Sharpe" value={<span className="font-mono text-sm">{s.sharpe}</span>} />
              </div>
              <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                <span>{s.trades} trades · DD {s.drawdown}%</span>
                <div className="flex items-center gap-1.5">
                  <IconBtn><Play className="h-3.5 w-3.5" /></IconBtn>
                  <IconBtn><Pause className="h-3.5 w-3.5" /></IconBtn>
                  <IconBtn><Square className="h-3.5 w-3.5" /></IconBtn>
                  <IconBtn><Copy className="h-3.5 w-3.5" /></IconBtn>
                  <IconBtn><Settings2 className="h-3.5 w-3.5" /></IconBtn>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-2">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1">{value}</div>
    </div>
  );
}
function IconBtn({ children }: { children: React.ReactNode }) {
  return <button onClick={(e) => e.preventDefault()} className="rounded-md p-1.5 text-muted-foreground hover:bg-surface-2 hover:text-foreground">{children}</button>;
}
