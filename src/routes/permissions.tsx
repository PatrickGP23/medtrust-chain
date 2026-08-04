import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ROLE_PERMISSIONS } from "@/lib/medauth";

export const Route = createFileRoute("/permissions")({
  head: () => ({
    meta: [
      { title: "Roles & Permissions — MedAuth" },
      {
        name: "description",
        content:
          "Read-only reference of what each MedAuth role can do across verification, flagging, record management, reporting and administration.",
      },
      { property: "og:title", content: "Roles & Permissions — MedAuth" },
      {
        property: "og:description",
        content: "Reference matrix of MedAuth role capabilities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PermissionsPage,
});

function PermissionsPage() {
  return (
    <AppShell
      title="Roles & permissions"
      subtitle="Read-only reference of the capabilities granted to each role."
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="size-4 text-primary" /> Capability matrix
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Role</TableHead>
                <TableHead>Verification</TableHead>
                <TableHead>Flagging</TableHead>
                <TableHead>Record management</TableHead>
                <TableHead>Reporting</TableHead>
                <TableHead>Administration</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ROLE_PERMISSIONS.map((r) => (
                <TableRow key={r.role}>
                  <TableCell className="font-medium">{r.role}</TableCell>
                  <TableCell className="text-muted-foreground">{r.scan}</TableCell>
                  <TableCell className="text-muted-foreground">{r.flag}</TableCell>
                  <TableCell className="text-muted-foreground">{r.manage}</TableCell>
                  <TableCell className="text-muted-foreground">{r.reports}</TableCell>
                  <TableCell className="text-muted-foreground">{r.admin}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p className="mt-4 text-xs text-muted-foreground">
            Permissions are enforced by the platform and cannot be edited from this screen.
          </p>
        </CardContent>
      </Card>
    </AppShell>
  );
}
