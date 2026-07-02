import { cls } from "@/lib/format";

export function PnlBadge({ value, pct, className }: { value?: number; pct?: number; className?: string }) {
  const v = value ?? pct ?? 0;
  const positive = v >= 0;
  const text = value !== undefined
    ? `${positive ? "+" : ""}$${Math.abs(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `${positive ? "+" : ""}${(pct as number).toFixed(2)}%`;
  return (
    <span className={cls(
      "inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs font-semibold",
      positive ? "bg-profit-soft" : "bg-loss-soft",
      className,
    )}>{text}</span>
  );
}

export function StatusDot({ status, label }: { status: "success" | "warn" | "error" | "info" | "idle"; label?: string }) {
  const color = {
    success: "text-profit", warn: "text-warning", error: "text-loss", info: "text-primary", idle: "text-muted-foreground",
  }[status];
  return (
    <span className="inline-flex items-center gap-2 text-xs">
      <span className={cls("relative inline-block h-2 w-2 rounded-full", color)}>
        <span className={cls("pulse-dot absolute inset-0 rounded-full", color)} />
        <span className={cls("relative block h-2 w-2 rounded-full", color === "text-profit" ? "bg-profit" : color === "text-warning" ? "bg-warning" : color === "text-loss" ? "bg-loss" : color === "text-primary" ? "bg-primary" : "bg-muted-foreground")} />
      </span>
      {label && <span className="text-muted-foreground">{label}</span>}
    </span>
  );
}

export function RiskMeter({ value, label }: { value: number; label?: string }) {
  // value: 0-100 (risk %)
  const clamped = Math.max(0, Math.min(100, value));
  const color = clamped < 40 ? "var(--color-profit)" : clamped < 70 ? "var(--color-warning)" : "var(--color-loss)";
  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{label}</span><span className="font-mono text-foreground">{clamped.toFixed(0)}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full transition-all" style={{ width: `${clamped}%`, background: color, boxShadow: `0 0 12px ${color}` }} />
      </div>
    </div>
  );
}

export function Pill({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "profit" | "loss" | "warning" | "primary" }) {
  const cl = {
    default: "bg-surface-2 text-foreground/80 border border-border",
    profit: "bg-profit-soft",
    loss: "bg-loss-soft",
    warning: "bg-warning-soft",
    primary: "bg-primary-soft",
  }[tone];
  return <span className={cls("inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide", cl)}>{children}</span>;
}
