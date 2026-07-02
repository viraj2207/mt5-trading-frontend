import { Link } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { TrendingUp } from "lucide-react";

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle?: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-chart-5/20 blur-3xl" />
      </div>

      <div className="relative grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
        {/* Left brand */}
        <div className="hidden flex-col justify-between p-12 lg:flex">
          <Link to="/splash" className="flex items-center gap-3">
            <div className="gradient-primary grid h-10 w-10 place-items-center rounded-xl shadow-glow">
              <span className="font-mono text-base font-bold text-primary-foreground">Q</span>
            </div>
            <div>
              <div className="font-semibold tracking-tight">Quantix</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">MT5 Algo Terminal</div>
            </div>
          </Link>

          <div className="space-y-6">
            <h2 className="max-w-md text-4xl font-semibold leading-tight tracking-tight">
              Automate your edge.
              <span className="block bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent">Trade with discipline.</span>
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              The professional algorithmic trading workspace for MetaTrader 5. Backtest, monitor risk, and execute with institutional-grade tooling.
            </p>
            <div className="glass-strong grid max-w-md grid-cols-3 gap-4 rounded-2xl p-5">
              {[["+18.9%","Best strategy"],["64.8%","Avg win rate"],["24ms","Avg latency"]].map(([v, l]) => (
                <div key={l}><div className="font-mono text-xl font-semibold">{v}</div><div className="text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div></div>
              ))}
            </div>
          </div>

          <div className="text-xs text-muted-foreground">© 2026 Quantix Labs · Markets carry risk</div>
        </div>

        {/* Right form */}
        <div className="flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="gradient-primary grid h-10 w-10 place-items-center rounded-xl shadow-glow">
                <TrendingUp className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="font-semibold">Quantix</div>
            </div>
            <div className="glass-strong rounded-2xl p-8 animate-fade-up">
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
              <div className="mt-6 space-y-4">{children}</div>
              {footer && <div className="mt-6 border-t border-border pt-4 text-center text-sm">{footer}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
