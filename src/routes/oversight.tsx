import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge, toneForState } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import { USERS } from "@/lib/medauth";

export const Route = createFileRoute("/oversight")({
  head: () => ({
    meta: [
      { title: "User Oversight — MedAuth" },
      {
        name: "description",
        content:
          "Regulatory oversight of registered MedAuth accounts by role, with the ability to deactivate non-compliant participants.",
      },
      { property: "og:title", content: "User Oversight — MedAuth" },
      {
        property: "og:description",
        content: "Registered network participants by role, with account deactivation controls.",
      },
    ],
  }),
  component: OversightPage,
});

function OversightPage() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [deactivated, setDeactivated] = useState<string[]>([]);

  const roles = useMemo(() => Array.from(new Set(USERS.map((u) => u.role))), []);
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return USERS.filter((u) => role === "all" || u.role === role).filter(
      (u) => !q || [u.name, u.email, u.org].some((v) => v.toLowerCase().includes(q)),
    );
  }, [query, role]);

  return (
    <AppShell
      title="User oversight"
      subtitle="Registered participants across every organisation on the network."
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="size-4 text-primary" /> Registered users ({rows.length})
          </CardTitle>
          <div className="flex flex-wrap gap-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email or organisation"
              className="sm:w-64"
            />
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger className="sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All roles</SelectItem>
                {roles.map((r) => (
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
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Organisation</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((u) => {
                const off = deactivated.includes(u.email);
                const state = off ? "Suspended" : u.state;
                return (
                  <TableRow key={u.email} className={off ? "opacity-60" : ""}>
                    <TableCell className="font-medium">{u.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                    <TableCell className="text-sm">{u.role}</TableCell>
                    <TableCell className="text-sm">{u.org}</TableCell>
                    <TableCell>
                      <StatusBadge tone={toneForState(state)}>{state}</StatusBadge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="sm"
                        variant={off ? "outline" : "destructive"}
                        onClick={() => {
                          setDeactivated((prev) =>
                            off ? prev.filter((e) => e !== u.email) : [...prev, u.email],
                          );
                          toast.success(
                            off ? `${u.name} reactivated.` : `${u.name}'s account deactivated.`,
                          );
                        }}
                      >
                        {off ? "Reactivate" : "Deactivate"}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}
