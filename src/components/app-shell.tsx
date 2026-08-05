import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShieldCheck,
  ChevronDown,
  Bell,
  User,
  Settings,
  LogOut,
  Check,
  WifiOff,
  RefreshCw,
  MoreHorizontal,
} from "lucide-react";
import { useRole } from "@/lib/use-role";
import { useNotifications } from "@/lib/use-notifications";
import { useOffline } from "@/lib/use-offline";
import { NAV_BY_ROLE, PROFILE_BY_ROLE, ROLES, type RoleId } from "@/lib/medauth";
import { ConsentBanner } from "@/components/consent-banner";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { role, roleId, changeRole } = useRole();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const items = NAV_BY_ROLE[roleId];

  return (
    <div className="stage-bg min-h-screen w-full">
      <div className="mx-auto flex min-h-screen w-full max-w-[420px] flex-col items-center gap-3 px-3 py-4 sm:py-6">
        <DemoRoleSwitcher roleId={roleId} onChangeRole={changeRole} />

        <PhoneFrame>
          <ConsentBanner />
          <div className="phone-app flex h-full min-h-0 w-full flex-col bg-background">
            <TopBar roleId={roleId} roleLabel={role.label} />
            <OfflineBanner />

            <header className="border-b border-border bg-card px-4 pb-3 pt-3">
              <h1 className="text-[22px] font-semibold leading-tight tracking-tight text-foreground">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-0.5 text-[15px] leading-snug text-muted-foreground">{subtitle}</p>
              ) : null}
              {actions ? (
                <div className="mt-3 flex flex-col gap-2 [&_button]:w-full [&>a]:w-full">{actions}</div>
              ) : null}
            </header>

            <main className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-4 text-[15px]">
              {children}
            </main>

            <BottomNav items={items} pathname={pathname} roleLabel={role.label} />
          </div>
        </PhoneFrame>

        <p className="pb-2 text-center text-xs text-primary-foreground/60">
          MedAuth mobile prototype — WISSEN Group
        </p>
      </div>
    </div>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-[375px] shrink-0 rounded-[40px] border-[3px] border-device-bezel bg-device-bezel p-2 shadow-device">
      <div className="relative h-[720px] max-h-[78vh] min-h-[560px] overflow-hidden rounded-[34px] bg-background">
        {/* Dynamic island */}
        <div className="pointer-events-none absolute left-1/2 top-2 z-40 h-7 w-[92px] -translate-x-1/2 rounded-full bg-device-bezel" />
        {children}
        {/* Home indicator */}
        <div className="pointer-events-none absolute bottom-1.5 left-1/2 z-40 h-1 w-32 -translate-x-1/2 rounded-full bg-foreground/35" />
      </div>
    </div>
  );
}

function DemoRoleSwitcher({
  roleId,
  onChangeRole,
}: {
  roleId: RoleId;
  onChangeRole: (id: RoleId) => void;
}) {
  const role = ROLES.find((r) => r.id === roleId)!;
  return (
    <div className="flex w-full max-w-[375px] items-center justify-between gap-2">
      <span className="text-[11px] font-semibold uppercase tracking-widest text-primary-foreground/70">
        Demo mode
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Demo role: ${role.label}. Switch role`}
          className="flex min-h-9 items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-card transition-colors hover:bg-muted"
        >
          <span className="truncate">{role.label}</span>
          <ChevronDown className="size-4 opacity-70" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          <DropdownMenuLabel>Demo role ({ROLES.length})</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {ROLES.map((r) => (
            <DropdownMenuItem key={r.id} onSelect={() => onChangeRole(r.id)}>
              <div className="flex w-full items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium">{r.label}</p>
                  <p className="text-xs text-muted-foreground">{r.org}</p>
                </div>
                {r.id === roleId ? <Check className="size-4 text-primary" /> : null}
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function OfflineBanner() {
  const { offline, syncing, pending } = useOffline();
  if (!offline && !syncing) return null;

  return (
    <div
      role="status"
      className="flex items-center gap-2 border-b border-border bg-muted px-4 py-2 text-[13px] text-foreground"
    >
      {offline ? (
        <WifiOff className="size-4 shrink-0" aria-hidden="true" />
      ) : (
        <RefreshCw className="size-4 shrink-0 animate-spin" aria-hidden="true" />
      )}
      <p className="min-w-0 font-medium">
        {offline
          ? `Offline mode — cached results only. ${pending} item${pending === 1 ? "" : "s"} pending sync.`
          : `Syncing ${pending} item${pending === 1 ? "" : "s"}…`}
      </p>
    </div>
  );
}

type NavItem = (typeof NAV_BY_ROLE)[RoleId][number];

function TopBar({ roleId, roleLabel }: { roleId: RoleId; roleLabel: string }) {
  const navigate = useNavigate();
  const { unreadCount } = useNotifications();
  const profile = PROFILE_BY_ROLE[roleId];

  return (
    <div className="flex h-[4.75rem] shrink-0 items-end justify-between gap-2 border-b border-border bg-card px-4 pb-2">
      <Link to="/" className="flex min-w-0 items-center gap-2">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <ShieldCheck className="size-4" />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-base font-semibold text-foreground">MedAuth</span>
          <span className="block truncate text-[11px] text-muted-foreground">{roleLabel}</span>
        </span>
      </Link>

      <div className="flex shrink-0 items-center gap-1">
        <Link
          to="/notifications"
          aria-label={`Notifications (${unreadCount} unread)`}
          className="relative flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Bell className="size-5" />
          {unreadCount > 0 ? (
            <span className="absolute right-1.5 top-1.5 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-4 text-destructive-foreground">
              {unreadCount}
            </span>
          ) : null}
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Account menu"
            className="flex size-11 items-center justify-center rounded-lg transition-colors hover:bg-muted"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
              {profile.name
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>{profile.name}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => navigate({ to: "/profile" })}>
              <User className="size-4" /> View profile
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => navigate({ to: "/settings" })}>
              <Settings className="size-4" /> Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => navigate({ to: "/login" })}>
              <LogOut className="size-4" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

function BottomNav({
  items,
  pathname,
  roleLabel,
}: {
  items: NavItem[];
  pathname: string;
  roleLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const primary = items.length > 5 ? items.slice(0, 4) : items;
  const overflow = items.length > 5 ? items.slice(4) : [];

  return (
    <nav
      aria-label="Main navigation"
      className="flex shrink-0 items-stretch justify-around gap-0.5 border-t border-border bg-card px-1 pb-4 pt-1"
    >
      {primary.map((item) => {
        const active = pathname === item.to;
        return (
          <Link
            key={item.to + item.label}
            to={item.to}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-[52px] min-w-11 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[10px] font-medium leading-tight transition-colors",
              active ? "bg-primary-soft text-primary" : "text-muted-foreground",
            )}
          >
            <item.icon className="size-5 shrink-0" />
            <span className="w-full truncate text-center">{item.label}</span>
          </Link>
        );
      })}

      {overflow.length > 0 ? (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="More navigation items"
            className="flex min-h-[52px] min-w-11 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[10px] font-medium leading-tight text-muted-foreground"
          >
            <MoreHorizontal className="size-5" />
            <span>More</span>
          </SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-2xl p-4">
            <SheetTitle className="text-base">{roleLabel} — more</SheetTitle>
            <div className="mt-3 flex flex-col gap-1">
              {overflow.map((item) => (
                <Link
                  key={item.to + item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex min-h-[52px] items-center gap-3 rounded-xl px-3 text-[15px] font-medium transition-colors",
                    pathname === item.to
                      ? "bg-primary-soft text-primary"
                      : "text-foreground hover:bg-muted",
                  )}
                >
                  <item.icon className="size-5" />
                  {item.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      ) : null}
    </nav>
  );
}
