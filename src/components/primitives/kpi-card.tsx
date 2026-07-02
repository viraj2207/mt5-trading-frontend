import { type ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cls } from "@/lib/format";

export function KpiCard({
  label, value, sub, icon: Icon, trend, accent,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  icon?: LucideIcon;
  trend?: number;            // signed percent
  accent?: "primary" | "profit" | "loss" | "warning";
}) {
  const accentBg = {
    primary: "bg-primary-soft",
    profit: "bg-profit-soft",
    loss: "bg-loss-soft",
    warning: "bg-warning-soft",
  }[accent || "primary"];

  return (
    <div className="glass group relative overflow-hidden rounded-2xl p-5 transition hover:border-border-strong">
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 blur-2xl transition group-hover:bg-primary/10" />
      <div className="flex items-start justify-between gap-3">
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
        {Icon && (
          <div className={cls("grid h-9 w-9 place-items-center rounded-xl", accentBg)}>
            <Icon className="h-4.5 w-4.5" strokeWidth={2} />
          </div>
        )}
      </div>
      <div className="mt-3 font-mono text-2xl font-semibold tracking-tight md:text-[28px]">{value}</div>
      <div className="mt-2 flex items-center gap-2 text-xs">
        {typeof trend === "number" && (
          <span className={cls(
            "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-mono font-medium",
            trend >= 0 ? "bg-profit-soft" : "bg-loss-soft",
          )}>
            {trend >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {trend >= 0 ? "+" : ""}{trend.toFixed(2)}%
          </span>
        )}
        {sub && <span className="text-muted-foreground">{sub}</span>}
      </div>
    </div>
  );
}
