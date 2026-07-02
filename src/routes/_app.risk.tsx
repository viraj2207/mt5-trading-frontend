import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert, ShieldCheck, Save } from "lucide-react";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";
import { KpiCard } from "@/components/primitives/kpi-card";
import { RiskMeter } from "@/components/primitives/indicators";

export const Route = createFileRoute("/_app/risk")({
  head: () => ({ meta: [{ title: "Risk Management — Quantix" }] }),
  component: RiskPage,
});

function RiskPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Risk Management"
        subtitle="Account-wide guardrails enforced before every trade"
        actions={<button className="inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow"><Save className="h-4 w-4" /> Save</button>}
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <KpiCard label="Risk Engine" value="ACTIVE" icon={ShieldCheck} accent="profit" />
        <KpiCard label="Account Risk" value="28%" accent="primary" />
        <KpiCard label="Daily Loss" value="-$540" accent="warning" />
        <KpiCard label="Max DD Used" value="84%" icon={ShieldAlert} accent="loss" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <GlassCard>
          <SectionHeader title="Account Exposure" />
          <div className="space-y-5">
            <RiskMeter label="Total exposure" value={64} />
            <RiskMeter label="Per-strategy exposure" value={28} />
            <RiskMeter label="Per-symbol exposure" value={42} />
            <RiskMeter label="Margin usage" value={14} />
            <RiskMeter label="Drawdown used" value={84} />
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Hard Limits" hint="Strategies are paused automatically when breached" />
          <div className="space-y-4">
            <Limit label="Max risk per trade" value="1.0%" />
            <Limit label="Daily loss limit" value="2.0%" />
            <Limit label="Weekly loss limit" value="5.0%" />
            <Limit label="Max drawdown" value="6.0%" />
            <Limit label="Max open trades" value="10" />
            <Limit label="Max leverage used" value="1:100" />
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <SectionHeader title="Per-Strategy Caps" />
        <div className="grid gap-3 md:grid-cols-2">
          {["Momentum Breakout v3","Mean Reversion FX","Gold Scalper Pro","Nasdaq Trend Rider"].map((n) => (
            <div key={n} className="flex items-center justify-between rounded-xl border border-border bg-surface-1 p-3">
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">{n}</div>
                <div className="text-xs text-muted-foreground">Risk cap · 1% per trade · max DD 4%</div>
              </div>
              <button className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-xs hover:bg-surface-3">Edit</button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

function Limit({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm">{label}</span>
      <input defaultValue={value} className="h-9 w-28 rounded-lg border border-border bg-surface-1 px-3 text-right font-mono text-sm" />
    </div>
  );
}
