import { createFileRoute } from "@tanstack/react-router";
import { Camera, Mail, Phone, MapPin } from "lucide-react";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [{ title: "Profile — Quantix" }] }),
  component: Profile,
});

function Profile() {
  return (
    <div className="space-y-6">
      <PageHeader title="User Profile" subtitle="Manage your personal information" />

      <div className="grid gap-4 xl:grid-cols-[320px_1fr]">
        <GlassCard>
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <div className="gradient-primary grid h-28 w-28 place-items-center rounded-2xl font-mono text-3xl font-bold text-primary-foreground shadow-glow">AK</div>
              <button className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-xl border border-border bg-surface-2 hover:bg-surface-3"><Camera className="h-4 w-4" /></button>
            </div>
            <h2 className="mt-4 text-xl font-semibold">Alex Korovin</h2>
            <p className="text-sm text-muted-foreground">Quantitative Trader · Pro tier</p>
            <div className="mt-4 grid w-full grid-cols-3 gap-2 border-t border-border pt-4 text-center">
              <Stat l="Strategies" v="12" />
              <Stat l="Win %" v="64.8" />
              <Stat l="Years" v="6" />
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeader title="Account Information" />
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Full name" defaultValue="Alex Korovin" icon={undefined} />
            <Field label="Email" defaultValue="alex@quantix.io" Icon={Mail} />
            <Field label="Phone" defaultValue="+1 (415) 555-0142" Icon={Phone} />
            <Field label="Location" defaultValue="San Francisco, CA" Icon={MapPin} />
            <Field label="Trader ID" defaultValue="QTX-83920" />
            <Field label="Subscription" defaultValue="Pro · renews 2026-03-12" />
          </div>
          <button className="mt-5 inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow">Save changes</button>
        </GlassCard>
      </div>
    </div>
  );
}

function Stat({ l, v }: { l: string; v: string }) {
  return <div><div className="font-mono text-base font-semibold">{v}</div><div className="text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div></div>;
}

function Field({ label, defaultValue, Icon, icon }: { label: string; defaultValue?: string; Icon?: any; icon?: any }) {
  void icon;
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="relative mt-1.5">
        {Icon && <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />}
        <input defaultValue={defaultValue} className={`h-10 w-full rounded-lg border border-border bg-surface-1 ${Icon ? "pl-9" : "pl-3"} pr-3 text-sm focus:border-primary focus:outline-none`} />
      </div>
    </label>
  );
}
