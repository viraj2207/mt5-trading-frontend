import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Smartphone, Key, Monitor, LogOut } from "lucide-react";
import { GlassCard, PageHeader, SectionHeader } from "@/components/primitives/glass-card";
import { StatusDot } from "@/components/primitives/indicators";

export const Route = createFileRoute("/_app/security")({
  head: () => ({ meta: [{ title: "Security & 2FA — Quantix" }] }),
  component: Security,
});

function Security() {
  return (
    <div className="space-y-6">
      <PageHeader title="Security & Two-Factor Authentication" subtitle="Protect your account and trading capital" />

      <div className="grid gap-4 md:grid-cols-3">
        <GlassCard>
          <div className="flex items-center gap-3">
            <div className="bg-profit-soft grid h-10 w-10 place-items-center rounded-xl"><ShieldCheck className="h-5 w-5" /></div>
            <div>
              <div className="text-sm font-semibold">Account secured</div>
              <div className="text-xs text-muted-foreground">All recommended protections active</div>
            </div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">2FA Method</div>
          <div className="mt-2 font-mono text-lg">Authenticator app</div>
        </GlassCard>
        <GlassCard>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Last login</div>
          <div className="mt-2 font-mono text-lg">Today · 09:12 UTC</div>
        </GlassCard>
      </div>

      <GlassCard>
        <SectionHeader title="Two-Factor Authentication" />
        <div className="divide-y divide-border">
          <Row Icon={Smartphone} title="Authenticator app" desc="Google Authenticator / 1Password" status="success" actionLabel="Re-pair" />
          <Row Icon={Key} title="Hardware security key" desc="YubiKey or Passkey" status="idle" actionLabel="Add key" />
          <Row Icon={Smartphone} title="SMS backup" desc="+1 (415) ••• 0142" status="success" actionLabel="Disable" />
        </div>
      </GlassCard>

      <GlassCard>
        <SectionHeader title="Change Password" />
        <div className="grid gap-3 md:grid-cols-3">
          <input type="password" placeholder="Current password" className="h-10 rounded-lg border border-border bg-surface-1 px-3 text-sm focus:border-primary focus:outline-none" />
          <input type="password" placeholder="New password" className="h-10 rounded-lg border border-border bg-surface-1 px-3 text-sm focus:border-primary focus:outline-none" />
          <input type="password" placeholder="Confirm new" className="h-10 rounded-lg border border-border bg-surface-1 px-3 text-sm focus:border-primary focus:outline-none" />
        </div>
        <button className="mt-4 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow">Update password</button>
      </GlassCard>

      <GlassCard>
        <SectionHeader title="Active Sessions" />
        <div className="divide-y divide-border">
          {[
            ["MacBook Pro · Safari", "San Francisco, US", "Active now", true],
            ["iPhone 15 · iOS app", "San Francisco, US", "3h ago", false],
            ["Windows · Chrome",    "New York, US",     "2d ago", false],
          ].map(([d, l, t, cur]) => (
            <div key={d as string} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3">
                <div className="bg-surface-2 grid h-9 w-9 place-items-center rounded-lg"><Monitor className="h-4 w-4" /></div>
                <div>
                  <div className="text-sm font-medium">{d as string} {cur && <span className="ml-2 rounded bg-profit-soft px-1.5 py-0.5 text-[10px] uppercase">current</span>}</div>
                  <div className="text-xs text-muted-foreground">{l as string} · {t as string}</div>
                </div>
              </div>
              {!cur && <button className="inline-flex items-center gap-1 rounded-md bg-loss-soft px-2 py-1 text-xs font-medium hover:bg-loss/20"><LogOut className="h-3 w-3" /> Sign out</button>}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

function Row({ Icon, title, desc, status, actionLabel }: { Icon: any; title: string; desc: string; status: "success" | "idle"; actionLabel: string }) {
  return (
    <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
      <div className="flex items-center gap-3">
        <div className="bg-primary-soft grid h-10 w-10 place-items-center rounded-xl"><Icon className="h-4.5 w-4.5" /></div>
        <div>
          <div className="text-sm font-medium">{title}</div>
          <div className="text-xs text-muted-foreground">{desc}</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <StatusDot status={status} label={status === "success" ? "Enabled" : "Disabled"} />
        <button className="rounded-md border border-border bg-surface-1 px-2.5 py-1 text-xs hover:bg-surface-2">{actionLabel}</button>
      </div>
    </div>
  );
}
