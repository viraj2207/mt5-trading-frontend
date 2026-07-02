import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Lock, User } from "lucide-react";
import { AuthShell } from "@/components/auth-shell";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — Quantix" }] }),
  component: Register,
});

function Register() {
  return (
    <AuthShell
      title="Create your terminal"
      subtitle="Start with a free paper-trading sandbox"
      footer={<>Already trading with us? <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link></>}
    >
      <div className="grid grid-cols-2 gap-3">
        <Input Icon={User} type="text" placeholder="Alex" label="First name" />
        <Input Icon={User} type="text" placeholder="Korovin" label="Last name" />
      </div>
      <Input Icon={Mail} type="email" placeholder="trader@quantix.io" label="Email" />
      <Input Icon={Lock} type="password" placeholder="At least 12 characters" label="Password" />
      <label className="flex items-start gap-2 text-xs text-muted-foreground">
        <input type="checkbox" className="mt-0.5 accent-primary" />
        I agree to the Terms of Service and acknowledge the risk disclosure.
      </label>
      <Link to="/" className="block w-full rounded-xl gradient-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90">
        Create account
      </Link>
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
