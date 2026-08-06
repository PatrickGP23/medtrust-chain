import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  Ban,
  Boxes,
  Check,
  CheckCircle2,
  Database,
  Download,
  Link2,
  Minus,
  Pencil,
  RefreshCw,
  ScrollText,
  Server,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge, toneForState } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  ADMIN_ROLE_OPTIONS,
  ADMIN_USERS,
  API_GATEWAY,
  AUDIT_LOG,
  BLOCKCHAIN_STATUS,
  INTEGRATION_MONITORS,
  OFFLINE_QUEUE,
  PERMISSION_ACTIONS,
  PERMISSION_MATRIX,
  type AdminUser,
} from "@/lib/medauth";

export const Route = createFileRoute("/administration")({
  head: () => ({
    meta: [
      { title: "Administration — MedAuth" },
      {
        name: "description",
        content:
          "Administer MedAuth accounts and roles, review the permission matrix, and monitor API, blockchain, database and offline sync health with a searchable audit log.",
      },
      { property: "og:title", content: "Administration — MedAuth" },
      {
        property: "og:description",
        content:
          "User management, role permissions, integration health and audit logging for the MedAuth platform.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdministrationPage,
});

const EMPTY = {
  name: "",
  email: "",
  role: "Consumer",
  org: "",
  region: "",
};

const STATES: AdminUser["state"][] = ["Active", "Inactive", "Suspended", "Pending"];

function AdministrationPage() {
  return (
    <AppShell
      title="Administration"
      subtitle="Accounts, role permissions and platform health for the MedAuth network."
    >
      <Tabs defaultValue="users">
        <TabsList className="w-full">
          <TabsTrigger value="users" className="flex-1">
            <Users className="size-4" /> User management
          </TabsTrigger>
          <TabsTrigger value="integration" className="flex-1">
            <Activity className="size-4" /> Integration status
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="mt-4 space-y-4">
          <UserManagement />
          <PermissionsPanel />
        </TabsContent>

        <TabsContent value="integration" className="mt-4 space-y-4">
          <IntegrationStatus />
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}

/* ---------------- User management ---------------- */

function UserManagement() {
  const [rows, setRows] = useState<AdminUser[]>(ADMIN_USERS);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [addOpen, setAddOpen] = useState(false);
  const [draft, setDraft] = useState(EMPTY);
  const [editing, setEditing] = useState<AdminUser | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows
      .filter((u) => roleFilter === "all" || u.role === roleFilter)
      .filter(
        (u) =>
          !q ||
          [u.id, u.name, u.email, u.org, u.region].some((v) => v.toLowerCase().includes(q)),
      );
  }, [rows, query, roleFilter]);

  function addUser() {
    if (!draft.name.trim() || !draft.email.trim()) {
      toast.error("Name and email are required.");
      return;
    }
    const id = `USR-${1009 + rows.length - ADMIN_USERS.length}`;
    setRows((r) => [
      {
        id,
        name: draft.name.trim(),
        email: draft.email.trim(),
        role: draft.role,
        org: draft.org.trim() || "—",
        region: draft.region.trim() || "—",
        state: "Active",
        registered: new Date().toISOString().slice(0, 10),
        lastLogin: "—",
      },
      ...r,
    ]);
    setDraft(EMPTY);
    setAddOpen(false);
    toast.success(`${id} created and invite sent.`);
  }

  function saveEdit() {
    if (!editing) return;
    setRows((r) => r.map((u) => (u.id === editing.id ? editing : u)));
    toast.success(`${editing.id} updated.`);
    setEditing(null);
  }

  function toggleState(u: AdminUser) {
    const next: AdminUser["state"] = u.state === "Active" ? "Inactive" : "Active";
    setRows((r) => r.map((x) => (x.id === u.id ? { ...x, state: next } : x)));
    toast.success(`${u.name} ${next === "Inactive" ? "deactivated" : "reactivated"}.`);
  }

  function remove(u: AdminUser) {
    setRows((r) => r.filter((x) => x.id !== u.id));
    toast.success(`${u.id} deleted.`);
  }

  return (
    <Card className="rounded-2xl shadow-card">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="size-4 text-primary" /> Accounts ({filtered.length})
          </CardTitle>
          <Button size="sm" onClick={() => setAddOpen(true)}>
            <UserPlus className="size-4" /> Add new user
          </Button>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID, name, email, organisation or region"
            className="sm:max-w-sm"
          />
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="sm:w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All roles</SelectItem>
              {ADMIN_ROLE_OPTIONS.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Organisation</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last login</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((u) => (
              <TableRow key={u.id}>
                <TableCell className="font-mono text-xs">{u.id}</TableCell>
                <TableCell className="font-medium whitespace-nowrap">{u.name}</TableCell>
                <TableCell className="text-muted-foreground">{u.email}</TableCell>
                <TableCell className="whitespace-nowrap">{u.role}</TableCell>
                <TableCell className="whitespace-nowrap">{u.org}</TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {u.region}
                </TableCell>
                <TableCell>
                  <StatusBadge tone={toneForState(u.state)}>{u.state}</StatusBadge>
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {u.lastLogin}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditing(u)}>
                      <Pencil className="size-4" /> Edit
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => toggleState(u)}>
                      {u.state === "Active" ? (
                        <>
                          <Ban className="size-4" /> Deactivate
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="size-4" /> Activate
                        </>
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive"
                      onClick={() => remove(u)}
                    >
                      <Trash2 className="size-4" /> Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} className="py-10 text-center text-muted-foreground">
                  No accounts match those filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add new user</DialogTitle>
            <DialogDescription>
              An invitation email is sent to the address below with a one-time sign-in link.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Field label="Full name" id="n-name">
              <Input
                id="n-name"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Jane Doe"
              />
            </Field>
            <Field label="Email" id="n-email">
              <Input
                id="n-email"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                placeholder="jane.doe@example.com"
              />
            </Field>
            <div className="grid gap-2">
              <Label>Role</Label>
              <Select value={draft.role} onValueChange={(v) => setDraft({ ...draft, role: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ADMIN_ROLE_OPTIONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Field label="Organisation" id="n-org">
              <Input
                id="n-org"
                value={draft.org}
                onChange={(e) => setDraft({ ...draft, org: e.target.value })}
                placeholder="Greenfield Pharmacy"
              />
            </Field>
            <Field label="Region" id="n-region">
              <Input
                id="n-region"
                value={draft.region}
                onChange={(e) => setDraft({ ...draft, region: e.target.value })}
                placeholder="Gold Coast, QLD"
              />
            </Field>
          </div>
          <DialogFooter>
            <Button onClick={addUser}>Create account</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit {editing?.id}</DialogTitle>
            <DialogDescription>Update account details, role and status.</DialogDescription>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4">
              <Field label="Full name" id="e-name">
                <Input
                  id="e-name"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                />
              </Field>
              <Field label="Email" id="e-email">
                <Input
                  id="e-email"
                  value={editing.email}
                  onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                />
              </Field>
              <div className="grid gap-2">
                <Label>Role</Label>
                <Select
                  value={editing.role}
                  onValueChange={(v) => setEditing({ ...editing, role: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ADMIN_ROLE_OPTIONS.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Field label="Organisation" id="e-org">
                <Input
                  id="e-org"
                  value={editing.org}
                  onChange={(e) => setEditing({ ...editing, org: e.target.value })}
                />
              </Field>
              <Field label="Region" id="e-region">
                <Input
                  id="e-region"
                  value={editing.region}
                  onChange={(e) => setEditing({ ...editing, region: e.target.value })}
                />
              </Field>
              <div className="grid gap-2">
                <Label>Status</Label>
                <Select
                  value={editing.state}
                  onValueChange={(v) =>
                    setEditing({ ...editing, state: v as AdminUser["state"] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={saveEdit}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}

/* ---------------- Role permissions ---------------- */

function PermissionsPanel() {
  return (
    <Card className="rounded-2xl shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <ShieldCheck className="size-4 text-primary" /> Role permissions
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          Read-only reference. Permissions are enforced by the platform and cannot be edited here.
        </p>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-56">Permission</TableHead>
              {PERMISSION_MATRIX.map((r) => (
                <TableHead key={r.role} className="text-center whitespace-nowrap">
                  {r.role}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {PERMISSION_ACTIONS.map((action) => (
              <TableRow key={action}>
                <TableCell className="font-medium">{action}</TableCell>
                {PERMISSION_MATRIX.map((r) => {
                  const allowed = r.allowed.includes(action);
                  return (
                    <TableCell key={r.role} className="text-center">
                      <span className="sr-only">
                        {allowed ? "Allowed" : "Not allowed"}
                      </span>
                      {allowed ? (
                        <Check className="mx-auto size-4 text-success" aria-hidden />
                      ) : (
                        <Minus className="mx-auto size-4 text-muted-foreground/60" aria-hidden />
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

/* ---------------- Integration status ---------------- */

function IntegrationStatus() {
  const [pending, setPending] = useState(OFFLINE_QUEUE.pending);
  const [lastSync, setLastSync] = useState(OFFLINE_QUEUE.lastSync);
  const [syncing, setSyncing] = useState(false);
  const [query, setQuery] = useState("");

  const auditRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUDIT_LOG.filter(
      (e) =>
        !q || [e.id, e.action, e.user, e.ip, e.actionType].some((v) => v.toLowerCase().includes(q)),
    );
  }, [query]);

  function forceSync() {
    setSyncing(true);
    setTimeout(() => {
      setPending(0);
      setLastSync(new Date().toISOString().slice(0, 16).replace("T", " "));
      setSyncing(false);
      toast.success("Offline queue flushed to the ledger.");
    }, 900);
  }

  function exportCsv() {
    toast.success(`Exporting ${auditRows.length} audit events to CSV…`);
  }

  const cards = [
    {
      label: "API Gateway",
      icon: Server,
      state: "Operational" as const,
      value: API_GATEWAY.p95,
      detail: `${API_GATEWAY.requests24h} requests / 24 h · ${API_GATEWAY.errorRate} errors`,
    },
    {
      label: "Blockchain Network",
      icon: Link2,
      state: "Operational" as const,
      value: BLOCKCHAIN_STATUS.blockHeight,
      detail: `${BLOCKCHAIN_STATUS.peers} peers · ${BLOCKCHAIN_STATUS.latency} write latency`,
    },
    {
      label: "Database",
      icon: Database,
      state: "Operational" as const,
      value: "0.4 s",
      detail: "Primary healthy · replica lag",
    },
    {
      label: "Offline Sync Queue",
      icon: Boxes,
      state: pending === 0 ? ("Operational" as const) : ("Degraded" as const),
      value: String(pending),
      detail: pending === 0 ? `Queue empty · last sync ${lastSync}` : `Pending items · last sync ${lastSync}`,
    },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label} className="rounded-2xl shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-muted-foreground">{c.label}</p>
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <c.icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight">{c.value}</p>
              <div className="mt-2 flex items-center gap-2">
                <StatusBadge tone={c.state === "Operational" ? "success" : "warning"}>
                  {c.state}
                </StatusBadge>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{c.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-2xl shadow-card">
        <CardHeader className="flex-row items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Activity className="size-4 text-primary" /> Integration monitoring
          </CardTitle>
          <Button size="sm" onClick={forceSync} disabled={syncing}>
            <RefreshCw className={syncing ? "size-4 animate-spin" : "size-4"} /> Force sync
          </Button>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last check</TableHead>
                <TableHead>Latency</TableHead>
                <TableHead className="text-right">Uptime (30 d)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {INTEGRATION_MONITORS.map((m) => (
                <TableRow key={m.name}>
                  <TableCell className="font-medium whitespace-nowrap">{m.name}</TableCell>
                  <TableCell className="text-muted-foreground">{m.type}</TableCell>
                  <TableCell>
                    <StatusBadge
                      tone={
                        m.state === "Operational"
                          ? "success"
                          : m.state === "Degraded"
                            ? "warning"
                            : "danger"
                      }
                    >
                      {m.state}
                    </StatusBadge>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {m.lastCheck}
                  </TableCell>
                  <TableCell>{m.latency}</TableCell>
                  <TableCell className="text-right font-mono text-xs">{m.uptime}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-card">
        <CardHeader className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <ScrollText className="size-4 text-primary" /> Audit log ({auditRows.length})
            </CardTitle>
            <Button size="sm" variant="outline" onClick={exportCsv}>
              <Download className="size-4" /> Export CSV
            </Button>
          </div>
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search event ID, user, action, type or IP"
            className="sm:max-w-sm"
          />
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event ID</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">IP address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditRows.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="font-mono text-xs">{e.id}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {e.timestamp}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{e.user}</TableCell>
                  <TableCell className="font-medium">{e.action}</TableCell>
                  <TableCell>
                    <StatusBadge tone={e.actionType === "Authentication" ? "warning" : "info"}>
                      {e.actionType}
                    </StatusBadge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs">{e.ip}</TableCell>
                </TableRow>
              ))}
              {auditRows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                    No audit events match that search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
