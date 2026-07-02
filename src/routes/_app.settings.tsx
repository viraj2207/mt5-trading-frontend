import { createFileRoute } from "@tanstack/react-router";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({ meta: [{ title: "Settings — Quantix" }] }),
  component: Settings,
});

function Settings() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Customize how Quantix behaves" />

      <GlassCard>
        <SectionHeader title="Preferences" />
        <div className="divide-y divide-border">
          <Toggle title="Email notifications" desc="Receive trade alerts and risk events by email" defaultOn />
          <Toggle title="Push notifications" desc="Browser push for critical events" defaultOn />
          <Toggle title="Sound on fills" desc="Play sound when an order is filled" />
          <Toggle title="Confirm before live order" desc="Show confirmation dialog before live execution" defaultOn />
          <Toggle title="Auto-pause on drawdown" desc="Stop strategies that breach drawdown limit" defaultOn />
        </div>
      </GlassCard>

      <GlassCard>
        <SectionHeader title="Display" />
        <div className="grid gap-4 md:grid-cols-3">
          <Select label="Theme" options={["Dark (default)","Light","System"]} />
          <Select label="Default account" options={["MT5-8842139","MT5-3310974"]} />
          <Select label="Default timeframe" options={["M5","M15","M30","H1","H4","D1"]} />
          <Select label="Currency display" options={["USD","EUR","GBP"]} />
          <Select label="Decimal precision" options={["2","4","5"]} />
          <Select label="Time zone" options={["UTC","America/New_York","Europe/London","Asia/Tokyo"]} />
        </div>
      </GlassCard>

      <GlassCard>
        <SectionHeader title="API Keys" hint="Connect external data and broker bridges" />
        <div className="rounded-xl border border-border bg-surface-1 p-3 font-mono text-xs">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">QTX_API_KEY</span>
            <span>qtx_live_••••••••••8a42</span>
            <button className="rounded-md border border-border px-2 py-1 hover:bg-surface-2">Rotate</button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

function Toggle({ title, desc, defaultOn }: { title: string; desc: string; defaultOn?: boolean }) {
  return (
    <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
      <div>
        <div className="text-sm font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <button className={`relative h-6 w-11 rounded-full transition ${defaultOn ? "bg-primary" : "bg-surface-2"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${defaultOn ? "left-5" : "left-0.5"}`} />
      </button>
    </div>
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
