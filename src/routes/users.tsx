import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { StatusBadge, toneForState } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { USERS } from "@/lib/medauth";

export const Route = createFileRoute("/users")({
  head: () => ({
    meta: [
      { title: "Users & Roles — MedAuth" },
      {
        name: "description",
        content:
          "Administer MedAuth accounts, assign supply-chain roles and approve organisations joining the network.",
      },
      { property: "og:title", content: "Users & Roles — MedAuth" },
      {
        property: "og:description",
        content: "Account administration and role assignment across the MedAuth network.",
      },
    ],
  }),
  component: UsersPage,
});

function UsersPage() {
  return (
    <AppShell
      title="Users & roles"
      subtitle="Accounts across every organisation on the network."
      actions={<Button>Invite user</Button>}
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Directory</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Organisation</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {USERS.map((u) => (
                <TableRow key={u.email}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell className="text-muted-foreground">{u.email}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell className="text-muted-foreground">{u.org}</TableCell>
                  <TableCell className="text-right">
                    <StatusBadge tone={toneForState(u.state)}>{u.state}</StatusBadge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}
