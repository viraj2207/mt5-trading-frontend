import { createFileRoute, Link } from "@tanstack/react-router";
import { ServerCrash } from "lucide-react";

export const Route = createFileRoute("/server-error")({
  head: () => ({ meta: [{ title: "Server error — Quantix" }] }),
  component: ServerErr,
});

function ServerErr() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass-strong max-w-md rounded-2xl p-10 text-center animate-fade-up">
        <div className="bg-loss-soft mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl">
          <ServerCrash className="h-7 w-7 text-loss" />
        </div>
        <h1 className="font-mono text-5xl font-bold tracking-tight">500</h1>
        <h2 className="mt-3 text-lg font-semibold">Trading server unreachable</h2>
        <p className="mt-2 text-sm text-muted-foreground">Our matching engine is having a moment. Engineers have been paged — please retry in a few seconds.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button className="rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow">Retry</button>
          <Link to="/" className="rounded-xl border border-border bg-surface-1 px-4 py-2.5 text-sm hover:bg-surface-2">Dashboard</Link>
        </div>
        <div className="mt-6 rounded-lg border border-border bg-surface-1 p-3 text-left font-mono text-[11px] text-muted-foreground">
          incident_id: INC-2026-0629-0842<br />trace: mt5-gateway/route#9
        </div>
      </div>
    </div>
  );
}
