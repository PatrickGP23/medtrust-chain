import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { UserPlus, Pencil, Ban, Trash2, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge, toneForState } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { toast } from "sonner";
import { ADMIN_ROLE_OPTIONS, ADMIN_USERS, type AdminUser } from "@/lib/medauth";

export const Route = createFileRoute("/users")({
  head: () => ({
    meta: [
      { title: "User Management — MedAuth" },
      {
        name: "description",
        content:
          "Create, edit, deactivate and delete MedAuth accounts, and assign supply-chain roles across the network.",
      },
      { property: "og:title", content: "User Management — MedAuth" },
      {
        property: "og:description",
        content: "Administer MedAuth accounts and assign roles across the network.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: UsersPage,
});

const EMPTY = { name: "", email: "", role: "Consumer" };

function UsersPage() {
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
      .filter((u) => !q || [u.id, u.name, u.email].some((v) => v.toLowerCase().includes(q)));
  }, [rows, query, roleFilter]);

  function addUser() {
    if (!draft.name.trim() || !draft.email.trim()) {
      toast.error("Name and email are required.");
      return;
    }
    const id = `USR-${1009 + rows.length - ADMIN_USERS.length + ADMIN_USERS.length}`;
    setRows((r) => [
      {
        id,
        name: draft.name.trim(),
        email: draft.email.trim(),
        role: draft.role,
        org: "—",
        region: "—",
        state: "Pending",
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
    const next = u.state === "Suspended" ? "Active" : "Suspended";
    setRows((r) => r.map((x) => (x.id === u.id ? { ...x, state: next } : x)));
    toast.success(`${u.name} ${next === "Suspended" ? "deactivated" : "reactivated"}.`);
  }

  function remove(u: AdminUser) {
    setRows((r) => r.filter((x) => x.id !== u.id));
    toast.success(`${u.id} deleted.`);
  }

  return (
    <AppShell
      title="User management"
      subtitle="Every account on the MedAuth network, with role assignment and lifecycle controls."
      actions={
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="size-4" /> Add user
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add user</DialogTitle>
              <DialogDescription>
                The account is created in a pending state until the invite is accepted.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="u-name">Full name</Label>
                <Input
                  id="u-name"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder="Jane Doe"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="u-email">Email</Label>
                <Input
                  id="u-email"
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  placeholder="jane.doe@example.com"
                />
              </div>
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
            </div>
            <DialogFooter>
              <Button onClick={addUser}>Create account</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base">Directory ({filtered.length})</CardTitle>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ID, name or email"
              className="sm:w-64"
            />
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="sm:w-52">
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
                <TableHead>Status</TableHead>
                <TableHead>Registered</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-mono text-xs">{u.id}</TableCell>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell className="text-muted-foreground">{u.email}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell>
                    <StatusBadge tone={toneForState(u.state)}>{u.state}</StatusBadge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{u.registered}</TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => setEditing(u)}>
                        <Pencil className="size-4" /> Edit
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => toggleState(u)}>
                        {u.state === "Suspended" ? (
                          <>
                            <CheckCircle2 className="size-4" /> Activate
                          </>
                        ) : (
                          <>
                            <Ban className="size-4" /> Deactivate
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
                  <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
                    No accounts match those filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit {editing?.id}</DialogTitle>
            <DialogDescription>Update the account details and role assignment.</DialogDescription>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="e-name">Full name</Label>
                <Input
                  id="e-name"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="e-email">Email</Label>
                <Input
                  id="e-email"
                  value={editing.email}
                  onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                />
              </div>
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
            </div>
          )}
          <DialogFooter>
            <Button onClick={saveEdit}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
