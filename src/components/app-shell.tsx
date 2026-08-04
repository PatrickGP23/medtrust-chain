import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { ShieldCheck, ChevronDown, Bell, User, Settings, LogOut } from "lucide-react";
import { useRole } from "@/lib/use-role";
import { useNotifications } from "@/lib/use-notifications";
import { NAV_BY_ROLE, PROFILE_BY_ROLE, ROLES, type RoleId } from "@/lib/medauth";
import { Badge } from "@/components/ui/badge";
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
    <div className="flex min-h-screen w-full bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground md:flex">
        <div className="flex items-center gap-2.5 border-b border-sidebar-border px-5 py-5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
            <ShieldCheck className="size-5" />
          </span>
          <div className="leading-tight">
            <p className="text-base font-semibold">MedAuth</p>
            <p className="text-[11px] uppercase tracking-widest opacity-70">WISSEN Group</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-widest opacity-60">
            {role.label}
          </p>
          {items.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to + item.label}
                to={item.to}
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
          <RoleSwitcher roleId={roleId} onChange={changeRole} />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card/90 px-6 py-4 backdrop-blur">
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
            <div className="md:hidden">
              <RoleSwitcher roleId={roleId} onChange={changeRole} compact />
            </div>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-foreground">{role.label}</p>
              <p className="text-xs text-muted-foreground">{role.org}</p>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-7">{children}</main>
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
