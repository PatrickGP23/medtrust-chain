import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, CheckCheck, Flag, RefreshCw, Info, X } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useNotifications } from "@/lib/use-notifications";
import type { NotificationKind } from "@/lib/medauth";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notification Centre — MedAuth" },
      {
        name: "description",
        content:
          "Counterfeit alerts, flag updates and ledger sync confirmations in one MedAuth notification centre.",
      },
      { property: "og:title", content: "Notification Centre — MedAuth" },
      {
        property: "og:description",
        content: "Stay across counterfeit alerts, flag updates and sync confirmations.",
      },
    ],
  }),
  component: NotificationsPage,
});

const KIND_META: Record<
  NotificationKind,
  { label: string; icon: typeof Info; className: string }
> = {
  counterfeit: {
    label: "Counterfeit alert",
    icon: AlertTriangle,
    className: "bg-destructive/10 text-destructive",
  },
  flag: { label: "Flag update", icon: Flag, className: "bg-primary/10 text-primary" },
  sync: { label: "Sync", icon: RefreshCw, className: "bg-accent/15 text-accent-foreground" },
  system: { label: "System", icon: Info, className: "bg-muted text-muted-foreground" },
};

const FILTERS = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "counterfeit", label: "Counterfeit alerts" },
  { id: "flag", label: "Flag updates" },
  { id: "sync", label: "Sync" },
] as const;

function NotificationsPage() {
  const { notifications, unreadCount, markAllRead, toggleRead, dismiss } = useNotifications();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");

  const visible = notifications.filter((n) => {
    if (filter === "all") return true;
    if (filter === "unread") return !n.read;
    return n.kind === filter;
  });

  return (
    <AppShell
      title="Notification centre"
      subtitle={`${unreadCount} unread of ${notifications.length} notifications`}
      actions={
        <Button variant="outline" onClick={markAllRead} disabled={unreadCount === 0}>
          <CheckCheck className="size-4" /> Mark all as read
        </Button>
      }
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Button
            key={f.id}
            size="sm"
            variant={filter === f.id ? "default" : "outline"}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {visible.map((n) => {
          const meta = KIND_META[n.kind];
          const Icon = meta.icon;
          return (
            <Card key={n.id} className={cn(!n.read && "border-primary/40 bg-primary/[0.03]")}>
              <CardContent className="flex items-start gap-4 p-4">
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl",
                    meta.className,
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-foreground">{n.title}</p>
                    <Badge variant="secondary">{meta.label}</Badge>
                    {!n.read ? <Badge>New</Badge> : null}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{n.body}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {n.timestamp} · {n.id}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button size="sm" variant="ghost" onClick={() => toggleRead(n.id)}>
                    {n.read ? "Mark unread" : "Mark read"}
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label="Dismiss notification"
                    onClick={() => dismiss(n.id)}
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {visible.length === 0 ? (
          <Card>
            <CardContent className="p-10 text-center text-sm text-muted-foreground">
              Nothing here — you are all caught up.
            </CardContent>
          </Card>
        ) : null}
      </div>
    </AppShell>
  );
}
