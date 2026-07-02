import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { AuthShell } from "@/components/auth-shell";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — Quantix" }] }),
  component: Forgot,
});

function Forgot() {
  return (
    <AuthShell
      title="Reset your password"
      subtitle="We'll send a secure link to your registered email"
      footer={<Link to="/login" className="font-medium text-primary hover:underline">← Back to sign in</Link>}
    >
      <label className="block">
        <span className="text-xs text-muted-foreground">Email</span>
        <div className="relative mt-1.5">
          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input type="email" placeholder="trader@quantix.io" className="h-11 w-full rounded-xl border border-border bg-surface-1 pl-9 pr-3 text-sm focus:border-primary focus:outline-none" />
        </div>
      </label>
      <button className="w-full rounded-xl gradient-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-glow">Send reset link</button>
      <p className="text-center text-xs text-muted-foreground">For security, the link expires in 15 minutes.</p>
    </AuthShell>
  );
}
