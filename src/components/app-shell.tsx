import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, ChevronDown, Bell, User, Settings, LogOut, Menu, Presentation, Check, WifiOff, RefreshCw } from "lucide-react";
import { useRole } from "@/lib/use-role";
import { useNotifications } from "@/lib/use-notifications";
import { useOffline } from "@/lib/use-offline";
import { NAV_BY_ROLE, PROFILE_BY_ROLE, ROLES, type RoleId } from "@/lib/medauth";
import { Badge } from "@/components/ui/badge";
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
    <div className="min-h-screen w-full bg-background">
      <ConsentBanner />
      <DemoModeBanner roleId={roleId} onChangeRole={changeRole} />
      <div className="flex min-h-[calc(100vh-2.5rem)] w-full">
        <aside className="sticky top-10 hidden h-[calc(100vh-2.5rem)] w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground md:flex">
          <SidebarInner roleLabel={role.label} items={items} pathname={pathname} roleId={roleId} onChangeRole={changeRole} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <OfflineBanner />
          <TopBar roleId={roleId} roleLabel={role.label}>
            <MobileNav roleLabel={role.label} items={items} pathname={pathname} roleId={roleId} onChangeRole={changeRole} />
          </TopBar>

          <header className="sticky top-24 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card/90 px-6 py-4 backdrop-blur">
            <div className="min-w-0">
              <h1 className="truncate text-xl font-semibold tracking-tight text-foreground">
                {title}
              </h1>
              {subtitle ? (
                <p className="truncate text-sm text-muted-foreground">{subtitle}</p>
              ) : null}
            </div>
            <div className="flex items-center gap-3">
              {actions}
            </div>
          </header>

          <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-7">{children}</main>
        </div>
      </div>
    </div>
  );
}

function OfflineBanner() {
  const { offline, pending, syncing, forceSync } = useOffline();
  if (!offline && !syncing) return null;

  return (
    <div
      role="status"
      className="flex flex-wrap items-center gap-3 border-b border-border bg-muted px-4 py-2.5 text-sm text-muted-foreground sm:px-6"
    >
      {offline ? (
        <WifiOff className="size-4 shrink-0" aria-hidden="true" />
      ) : (
        <RefreshCw className="size-4 shrink-0 animate-spin" aria-hidden="true" />
      )}
      <p className="font-medium text-foreground">
        {offline
          ? `Offline mode — cached results only. ${pending} item${pending === 1 ? "" : "s"} pending sync.`
          : `Syncing ${pending} item${pending === 1 ? "" : "s"}…`}
      </p>
      {!offline && pending > 0 ? null : null}
      {offline && pending > 0 ? (
        <button
          type="button"
          onClick={forceSync}
          disabled
          className="ml-auto rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium opacity-60"
        >
          Sync unavailable offline
        </button>
      ) : null}
    </div>
  );
}

function DemoModeBanner({
  roleId,
  onChangeRole,
}: {
  roleId: RoleId;
  onChangeRole: (id: RoleId) => void;
}) {
  const role = ROLES.find((r) => r.id === roleId)!;
  return (
    <div className="sticky top-0 z-30 flex h-10 items-center justify-between gap-3 bg-primary px-4 text-primary-foreground sm:px-6">
      <div className="flex min-w-0 items-center gap-2 text-xs sm:text-sm">
        <Presentation className="size-4 shrink-0" aria-hidden="true" />
        <span className="font-semibold uppercase tracking-widest">Demo mode</span>
        <span className="hidden truncate opacity-80 sm:inline">
          Switch roles to preview each dashboard
        </span>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Demo role: ${role.label}. Switch role`}
          className="flex shrink-0 items-center gap-2 rounded-md bg-primary-foreground/15 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-primary-foreground/25 sm:text-sm"
        >
          <span className="truncate">{role.label}</span>
          <ChevronDown className="size-4 opacity-80" />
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


type NavItem = (typeof NAV_BY_ROLE)[RoleId][number];

function SidebarInner({
  roleLabel,
  items,
  pathname,
  roleId,
  onChangeRole,
  onNavigate,
}: {
  roleLabel: string;
  items: NavItem[];
  pathname: string;
  roleId: RoleId;
  onChangeRole: (id: RoleId) => void;
  onNavigate?: () => void;
}) {
  return (
    <>
      <div className="flex items-center gap-2.5 border-b border-sidebar-border px-5 py-5">
        <span className="flex size-9 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
          <ShieldCheck className="size-5" />
        </span>
        <div className="leading-tight">
          <p className="text-base font-semibold">MedAuth</p>
          <p className="text-[11px] uppercase tracking-widest opacity-70">WISSEN Group</p>
        </div>
      </div>

      <nav aria-label="Main navigation" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-widest opacity-60">
          {roleLabel}
        </p>
        {items.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to + item.label}
              to={item.to}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <RoleSwitcher roleId={roleId} onChange={onChangeRole} />
      </div>
    </>
  );
}

function MobileNav(props: {
  roleLabel: string;
  items: NavItem[];
  pathname: string;
  roleId: RoleId;
  onChangeRole: (id: RoleId) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open navigation menu"
        className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="flex w-72 flex-col gap-0 bg-sidebar p-0 text-sidebar-foreground"
      >
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <SidebarInner {...props} onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}

function TopBar({
  roleId,
  roleLabel,
  children,
}: {
  roleId: RoleId;
  roleLabel: string;
  children?: React.ReactNode;
}) {
  const navigate = useNavigate();
  const { unreadCount } = useNotifications();
  const profile = PROFILE_BY_ROLE[roleId];

  return (
    <div className="sticky top-10 z-20 flex h-14 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-6">
      <div className="flex items-center gap-1 sm:gap-2">
      {children}
      <Link to="/" className="flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-base font-bold text-primary-foreground">
          M
        </span>
        <span className="text-base font-semibold tracking-tight text-foreground">MedAuth</span>
      </Link>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Badge variant="secondary" className="hidden sm:inline-flex">
          {roleLabel}
        </Badge>

        <Link
          to="/notifications"
          aria-label={`Notifications (${unreadCount} unread)`}
          className="relative flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Bell className="size-5" />
          {unreadCount > 0 ? (
            <span className="absolute -right-0.5 -top-0.5 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-4 text-destructive-foreground">
              {unreadCount}
            </span>
          ) : null}
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-muted">
            <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
              {profile.name
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-medium text-foreground">{profile.name}</span>
              <span className="block text-[11px] text-muted-foreground">{profile.email}</span>
            </span>
            <ChevronDown className="size-4 opacity-70" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>{roleLabel}</DropdownMenuLabel>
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

function RoleSwitcher({
  roleId,
  onChange,
  compact,
}: {
  roleId: RoleId;
  onChange: (id: RoleId) => void;
  compact?: boolean;
}) {
  const role = ROLES.find((r) => r.id === roleId)!;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors",
          compact
            ? "border border-border bg-card text-foreground hover:bg-muted"
            : "bg-sidebar-accent text-sidebar-accent-foreground hover:opacity-90",
        )}
      >
        <span className="truncate">
          <span className="block font-medium">{role.label}</span>
          {!compact && (
            <span className="block text-[11px] opacity-70">Switch role</span>
          )}
        </span>
        <ChevronDown className="size-4 shrink-0 opacity-70" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel>Demo role</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {ROLES.map((r) => (
          <DropdownMenuItem key={r.id} onSelect={() => onChange(r.id)}>
            <div>
              <p className="text-sm font-medium">{r.label}</p>
              <p className="text-xs text-muted-foreground">{r.org}</p>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
