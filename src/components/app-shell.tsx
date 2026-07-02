import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard, Boxes, FlaskConical, Activity, ShieldAlert, LineChart,
  History, Bell, Eye, Plug, User, Settings, LogOut, Search, ChevronDown,
  Menu, X, Sun, Moon, ShieldCheck,
} from "lucide-react";
import { cls } from "@/lib/format";
import { account } from "@/lib/mock/data";
import { StatusDot } from "@/components/primitives/indicators";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/strategies", label: "Strategies", icon: Boxes },
  { to: "/paper-trading", label: "Paper Trading", icon: FlaskConical },
  { to: "/live-trading", label: "Live Trading", icon: Activity },
  { to: "/risk", label: "Risk Management", icon: ShieldAlert },
  { to: "/analytics", label: "Analytics", icon: LineChart },
  { to: "/history", label: "Trade History", icon: History },
  { to: "/positions", label: "Open Positions", icon: Activity },
  { to: "/orders", label: "Orders", icon: Boxes },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/market-watch", label: "Market Watch", icon: Eye },
  { to: "/mt5-accounts", label: "MT5 Accounts", icon: Plug },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/security", label: "Security & 2FA", icon: ShieldCheck },
] as const;

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Sidebar */}
      <aside className={cls(
        "fixed inset-y-0 left-0 z-40 flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300",
        collapsed ? "w-[72px]" : "w-[248px]",
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      )}>
        <div className="flex h-16 items-center gap-2.5 px-4">
          <div className="gradient-primary grid h-9 w-9 shrink-0 place-items-center rounded-xl shadow-glow">
            <span className="font-mono text-sm font-bold text-primary-foreground">Q</span>
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold tracking-tight">Quantix</div>
              <div className="truncate text-[10px] uppercase tracking-wider text-muted-foreground">MT5 Algo Terminal</div>
            </div>
          )}
          <button onClick={() => setMobileOpen(false)} className="ml-auto lg:hidden">
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-2">
          {navItems.map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={cls(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all",
                  active
                    ? "bg-primary-soft text-foreground shadow-glow"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground",
                )}
              >
                {active && <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-primary" />}
                <item.icon className={cls("h-4.5 w-4.5 shrink-0", active && "text-primary")} strokeWidth={2} />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <Link to="/login" className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent">
            <LogOut className="h-4.5 w-4.5 shrink-0" />
            {!collapsed && <span>Sign out</span>}
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className={cls("flex min-w-0 flex-1 flex-col transition-all duration-300", collapsed ? "lg:pl-[72px]" : "lg:pl-[248px]")}>
        <TopBar onMenu={() => setMobileOpen(true)} onCollapse={() => setCollapsed((v) => !v)} />
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <div className="mx-auto w-full max-w-[1600px] animate-fade-up">
            <Outlet />
          </div>
        </main>
        <footer className="border-t border-border px-6 py-4 text-center text-xs text-muted-foreground">
          Quantix Terminal · Mock data for design preview · Markets carry risk
        </footer>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && <div onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden" />}
    </div>
  );
}

function TopBar({ onMenu, onCollapse }: { onMenu: () => void; onCollapse: () => void }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/70 px-4 backdrop-blur-xl md:px-6">
      <button onClick={onMenu} className="rounded-lg p-2 hover:bg-surface-2 lg:hidden">
        <Menu className="h-5 w-5" />
      </button>
      <button onClick={onCollapse} className="hidden rounded-lg p-2 hover:bg-surface-2 lg:block" aria-label="Toggle sidebar">
        <Menu className="h-5 w-5" />
      </button>

      <div className="relative hidden min-w-0 max-w-md flex-1 md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          placeholder="Search symbols, strategies, trades…"
          className="h-10 w-full rounded-xl border border-border bg-surface-1 pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />
        <kbd className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">⌘K</kbd>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Account selector */}
        <button className="hidden items-center gap-2 rounded-xl border border-border bg-surface-1 px-3 py-2 text-xs font-medium hover:bg-surface-2 sm:flex">
          <span className="font-mono text-foreground">{account.id}</span>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">{account.broker}</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </button>

        {/* MT5 status */}
        <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-1 px-3 py-2">
          <StatusDot status="success" />
          <span className="hidden font-mono text-xs text-muted-foreground md:inline">MT5 Live</span>
        </div>

        <button onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} className="rounded-xl border border-border bg-surface-1 p-2 hover:bg-surface-2" aria-label="Theme">
          {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>

        <Link to="/notifications" className="relative rounded-xl border border-border bg-surface-1 p-2 hover:bg-surface-2">
          <Bell className="h-4 w-4" />
          <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-loss px-1 font-mono text-[10px] font-bold text-loss-foreground">3</span>
        </Link>

        <Link to="/profile" className="flex items-center gap-2 rounded-xl border border-border bg-surface-1 p-1 pr-3 hover:bg-surface-2">
          <div className="gradient-primary grid h-7 w-7 place-items-center rounded-lg font-mono text-xs font-bold text-primary-foreground">AK</div>
          <span className="hidden text-xs font-medium md:inline">Alex K.</span>
        </Link>
      </div>
    </header>
  );
}
