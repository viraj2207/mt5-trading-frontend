import { createFileRoute, Link } from "@tanstack/react-router";
import { TrendingUp } from "lucide-react";

export const Route = createFileRoute("/splash")({
  head: () => ({ meta: [{ title: "Quantix — MT5 Algorithmic Trading Platform" }] }),
  component: Splash,
});

function Splash() {
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-2xl text-center animate-fade-up">
        <div className="mx-auto mb-8 grid h-20 w-20 place-items-center rounded-3xl gradient-primary shadow-glow">
          <TrendingUp className="h-10 w-10 text-primary-foreground" />
        </div>
        <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
          Quantix
          <span className="block bg-gradient-to-r from-primary via-chart-5 to-chart-2 bg-clip-text text-transparent">Algorithmic MT5</span>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base text-muted-foreground md:text-lg">
          A professional trading terminal for MetaTrader 5. Backtest strategies, manage risk, and execute with institutional speed.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/login" className="rounded-xl gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90">Enter Terminal</Link>
          <Link to="/register" className="rounded-xl border border-border bg-surface-1 px-6 py-3 text-sm font-semibold hover:bg-surface-2">Create account</Link>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-4 text-left">
          {[
            ["Backtest", "Validate strategies on years of tick data"],
            ["Risk Guard", "Auto-pause when drawdown limits are hit"],
            ["Live Execute", "24ms median latency to MT5 brokers"],
          ].map(([t, d]) => (
            <div key={t} className="glass rounded-2xl p-4">
              <div className="text-sm font-semibold">{t}</div>
              <div className="mt-1 text-xs text-muted-foreground">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
