import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ScrollText } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { AUDIT_LOG } from "@/lib/medauth";

export const Route = createFileRoute("/audit-log")({
  head: () => ({
    meta: [
      { title: "Audit Log — MedAuth" },
      {
        name: "description",
        content:
          "Searchable MedAuth audit trail of authentication, user management, ledger and export events with timestamps and IP addresses.",
      },
      { property: "og:title", content: "Audit Log — MedAuth" },
      {
        property: "og:description",
        content: "Full searchable audit trail of MedAuth system events.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuditLogPage,
});

const TYPES = ["Authentication", "User management", "Ledger", "Data export", "System"];

function AuditLogPage() {
  const [query, setQuery] = useState("");
  const [user, setUser] = useState("all");
  const [type, setType] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const users = useMemo(() => Array.from(new Set(AUDIT_LOG.map((e) => e.user))), []);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUDIT_LOG.filter((e) => user === "all" || e.user === user)
      .filter((e) => type === "all" || e.actionType === type)
      .filter((e) => !from || e.timestamp.slice(0, 10) >= from)
      .filter((e) => !to || e.timestamp.slice(0, 10) <= to)
      .filter((e) => !q || [e.id, e.action, e.user, e.ip].some((v) => v.toLowerCase().includes(q)));
  }, [query, user, type, from, to]);

  return (
    <AppShell
      title="Audit log"
      subtitle="Immutable record of every privileged action on the MedAuth platform."
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ScrollText className="size-4 text-primary" /> Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-5">
          <div className="grid gap-2 md:col-span-2">
            <Label htmlFor="a-search">Search</Label>
            <Input
              id="a-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Event ID, action, user or IP"
            />
          </div>
          <div className="grid gap-2">
            <Label>User</Label>
            <Select value={user} onValueChange={setUser}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All users</SelectItem>
                {users.map((u) => (
                  <SelectItem key={u} value={u}>
                    {u}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Action type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                {TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="grid gap-2">
              <Label htmlFor="a-from">From</Label>
              <Input id="a-from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="a-to">To</Label>
              <Input id="a-to" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-6 rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Events ({rows.length})</CardTitle>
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
              {rows.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="font-mono text-xs">{e.id}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {e.timestamp}
                  </TableCell>
                  <TableCell>{e.user}</TableCell>
                  <TableCell className="font-medium">{e.action}</TableCell>
                  <TableCell>
                    <StatusBadge tone={e.actionType === "Authentication" ? "warning" : "info"}>
                      {e.actionType}
                    </StatusBadge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs">{e.ip}</TableCell>
                </TableRow>
              ))}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                    No audit events match those filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}
