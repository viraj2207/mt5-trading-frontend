import { type ReactNode } from "react";
import { cls } from "@/lib/format";

export function GlassCard({
  children, className, padded = true, strong = false,
}: { children: ReactNode; className?: string; padded?: boolean; strong?: boolean }) {
  return (
    <div className={cls(strong ? "glass-strong" : "glass", "rounded-2xl", padded && "p-5", className)}>
      {children}
    </div>
  );
}

export function SectionHeader({
  title, action, hint,
}: { title: string; action?: ReactNode; hint?: string }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="min-w-0">
        <h2 className="text-sm font-semibold tracking-wide text-foreground/90 uppercase">{title}</h2>
        {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({
  title, subtitle, actions,
}: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
      <div className="min-w-0">
        <h1 className="truncate text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
