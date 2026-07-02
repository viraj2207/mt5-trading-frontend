import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Sparkles, ChevronRight } from "lucide-react";
import { useState } from "react";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";

export const Route = createFileRoute("/_app/strategies/new")({
  head: () => ({ meta: [{ title: "Create Strategy — Quantix" }] }),
  component: StrategyBuilder,
});

function StrategyBuilder() {
  return <Builder />;
}

export function Builder({ editing = false }: { editing?: boolean } = {}) {
  const [step, setStep] = useState(0);
  const steps = ["Basics", "Symbols & Timeframe", "Entry Rules", "Risk Management", "Review"];
  return (
    <div className="space-y-6">
      <Link to="/strategies" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>
      <PageHeader title={editing ? "Edit Strategy" : "Create New Strategy"} subtitle="Configure your algorithmic trading bot in 5 steps" />

      <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
        <GlassCard>
          <ol className="space-y-1">
            {steps.map((s, i) => (
              <li key={s}>
                <button onClick={() => setStep(i)} className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${i === step ? "bg-primary-soft" : "hover:bg-surface-2"}`}>
                  <span className="flex items-center gap-3">
                    <span className={`grid h-6 w-6 place-items-center rounded-full text-xs font-semibold ${i === step ? "gradient-primary text-primary-foreground" : "border border-border bg-surface-1 text-muted-foreground"}`}>{i + 1}</span>
                    {s}
                  </span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              </li>
            ))}
          </ol>
        </GlassCard>

        <GlassCard>
          <SectionHeader title={steps[step]} hint="Required fields are marked with *" action={
            <span className="inline-flex items-center gap-1.5 rounded-md bg-primary-soft px-2 py-1 text-xs"><Sparkles className="h-3 w-3" /> AI suggest</span>
          } />
          {step === 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Strategy name *" placeholder="Momentum Breakout v3" />
              <Field label="Description" placeholder="Trades breakouts on London open" />
              <Select label="Trading mode" options={["Paper", "Live"]} />
              <Select label="MT5 account" options={["MT5-8842139 · ICMarkets Live", "MT5-3310974 · Pepperstone Demo"]} />
            </div>
          )}
          {step === 1 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Select label="Symbol" options={["EURUSD","GBPUSD","XAUUSD","US100","BTCUSD"]} />
              <Select label="Timeframe" options={["M1","M5","M15","M30","H1","H4","D1"]} />
              <Field label="Trading hours start" placeholder="08:00 UTC" />
              <Field label="Trading hours end" placeholder="17:00 UTC" />
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-surface-1 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Indicator 1</div>
                <div className="mt-3 grid gap-3 md:grid-cols-3">
                  <Select label="Indicator" options={["EMA","RSI","MACD","Bollinger","ATR"]} />
                  <Field label="Period" placeholder="14" />
                  <Select label="Condition" options={["Crosses above","Crosses below","Greater than","Less than"]} />
                </div>
              </div>
              <button className="rounded-xl border border-dashed border-border-strong px-4 py-3 text-sm text-muted-foreground hover:border-primary hover:text-primary">+ Add indicator</button>
            </div>
          )}
          {step === 3 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Risk per trade (%)" placeholder="1.0" />
              <Field label="Max open trades" placeholder="3" />
              <Field label="Stop Loss (pips)" placeholder="30" />
              <Field label="Take Profit (pips)" placeholder="80" />
              <Field label="Daily loss limit (%)" placeholder="2.0" />
              <Field label="Max drawdown (%)" placeholder="6.0" />
            </div>
          )}
          {step === 4 && (
            <div className="space-y-3 text-sm">
              <p className="text-muted-foreground">Review your strategy configuration. You can backtest before going live.</p>
              <div className="rounded-xl border border-border bg-surface-1 p-4 font-mono text-xs">
                <pre className="whitespace-pre-wrap">{`name: Momentum Breakout v3
symbol: EURUSD
timeframe: M15
mode: Paper
risk_per_trade: 1.0%
stop_loss: 30 pips
take_profit: 80 pips`}</pre>
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
            <button onClick={() => setStep(Math.max(0, step - 1))} className="rounded-xl border border-border bg-surface-1 px-4 py-2 text-sm hover:bg-surface-2">Back</button>
            {step < steps.length - 1 ? (
              <button onClick={() => setStep(step + 1)} className="rounded-xl gradient-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow">Continue →</button>
            ) : (
              <button className="rounded-xl gradient-profit px-5 py-2 text-sm font-semibold text-profit-foreground">Create & Backtest</button>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <input placeholder={placeholder} className="mt-1.5 h-10 w-full rounded-lg border border-border bg-surface-1 px-3 text-sm focus:border-primary focus:outline-none" />
    </label>
  );
}
function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <select className="mt-1.5 h-10 w-full rounded-lg border border-border bg-surface-1 px-3 text-sm focus:border-primary focus:outline-none">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
