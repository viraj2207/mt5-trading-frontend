import { createFileRoute, Link } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { AuthShell } from "@/components/auth-shell";
import { login } from "@/services/auth";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Quantix" }] }),
  component: Login,
});

function Login() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your trading terminal"
      footer={<>Don't have an account? <Link to="/register" className="font-medium text-primary hover:underline">Create one</Link></>}
    >
      <Input Icon={Mail} type="email" placeholder="trader@quantix.io" label="Email" />
      <Input Icon={Lock} type="password" placeholder="••••••••" label="Password" />
      <div className="flex items-center justify-between text-xs">
        <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-primary" /> Remember this device</label>
        <Link to="/forgot-password" className="text-primary hover:underline">Forgot?</Link>
      </div>
      <Link to="/" className="block w-full rounded-xl gradient-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90">
        Sign in to terminal
      </Link>
      <div className="relative my-2 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
        <span className="hairline absolute left-0 top-1/2 h-px w-full" /><span className="relative bg-card px-3">or</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button className="rounded-xl border border-border bg-surface-1 px-3 py-2.5 text-sm hover:bg-surface-2">Google</button>
        <button className="rounded-xl border border-border bg-surface-1 px-3 py-2.5 text-sm hover:bg-surface-2">Microsoft</button>
      </div>
    </AuthShell>
  );
}

function Input({ Icon, type, placeholder, label }: { Icon: any; type: string; placeholder: string; label: string }) {
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="relative mt-1.5">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input type={type} placeholder={placeholder} className="h-11 w-full rounded-xl border border-border bg-surface-1 pl-9 pr-3 text-sm focus:border-primary focus:outline-none" />
      </div>
    </label>
  );
}
