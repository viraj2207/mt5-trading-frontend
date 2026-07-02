import { createFileRoute } from "@tanstack/react-router";
import { Plus, Plug, Trash2 } from "lucide-react";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";
import { Pill, StatusDot } from "@/components/primitives/indicators";
import { mt5Accounts } from "@/lib/mock/data";
import { fmtUsd } from "@/lib/format";

export const Route = createFileRoute("/_app/mt5-accounts")({
  head: () => ({ meta: [{ title: "MT5 Accounts — Quantix" }] }),
  component: Mt5,
});

function Mt5() {
  return (
    <div className="space-y-6">
      <PageHeader title="MT5 Account Connection" subtitle="Manage broker terminals connected to Quantix"
        actions={<button className="inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow"><Plus className="h-4 w-4" /> Add Account</button>}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {mt5Accounts.map((a) => (
          <GlassCard key={a.id}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary-soft grid h-11 w-11 place-items-center rounded-xl"><Plug className="h-5 w-5" /></div>
                <div>
                  <div className="font-semibold">{a.broker}</div>
                  <div className="text-xs text-muted-foreground">{a.server}</div>
                </div>
              </div>
              <Pill tone={a.type === "Live" ? "loss" : "primary"}>{a.type}</Pill>
            </div>
            <div className="my-4 rounded-xl border border-border bg-surface-1 p-3">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Login</div>
              <div className="mt-0.5 font-mono text-sm">{a.id}</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="text-muted-foreground">Balance</div>
                <div className="font-mono text-sm">{fmtUsd(a.balance)}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Currency</div>
                <div className="font-mono text-sm">{a.currency}</div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <StatusDot status={a.status === "Connected" ? "success" : "error"} label={a.status} />
              <button className="rounded-md p-1.5 text-muted-foreground hover:bg-loss-soft hover:text-loss"><Trash2 className="h-4 w-4" /></button>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard>
        <SectionHeader title="Connect New MT5 Account" hint="Provide your broker login credentials" />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Broker / Server *" placeholder="ICMarkets-Live04" />
          <Field label="Account Login *" placeholder="8842139" />
          <Field label="Password *" placeholder="••••••••" type="password" />
          <Field label="Investor Password (optional)" placeholder="read-only" type="password" />
        </div>
        <button className="mt-4 inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"><Plug className="h-4 w-4" /> Test & Connect</button>
      </GlassCard>
    </div>
  );
}

function Field({ label, placeholder, type = "text" }: { label: string; placeholder?: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <input type={type} placeholder={placeholder} className="mt-1.5 h-10 w-full rounded-lg border border-border bg-surface-1 px-3 text-sm focus:border-primary focus:outline-none" />
    </label>
  );
}
