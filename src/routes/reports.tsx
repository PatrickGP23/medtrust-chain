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
import { REPORTS } from "@/lib/medauth";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Counterfeit Reports — MedAuth" },
      {
        name: "description",
        content:
          "Investigate counterfeit medication cases raised by pharmacies, consumers and regulators, with severity and case status.",
      },
      { property: "og:title", content: "Counterfeit Reports — MedAuth" },
      {
        property: "og:description",
        content: "Counterfeit medication cases with severity, location and investigation status.",
      },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  const open = REPORTS.filter((r) => r.state !== "Closed").length;

  return (
    <AppShell
      title="Counterfeit reports"
      subtitle={`${open} cases currently open or under investigation.`}
      actions={<Button variant="destructive">Raise case</Button>}
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Case log</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Case</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Barcode</TableHead>
                <TableHead>Reported by</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead className="text-right">State</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {REPORTS.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono text-xs">{r.id}</TableCell>
                  <TableCell className="font-medium">{r.product}</TableCell>
                  <TableCell className="font-mono text-xs">{r.barcode}</TableCell>
                  <TableCell className="text-muted-foreground">{r.reportedBy}</TableCell>
                  <TableCell className="text-muted-foreground">{r.location}</TableCell>
                  <TableCell className="text-muted-foreground">{r.date}</TableCell>
                  <TableCell>
                    <StatusBadge tone={toneForState(r.severity)}>{r.severity}</StatusBadge>
                  </TableCell>
                  <TableCell className="text-right">
                    <StatusBadge tone={toneForState(r.state)}>{r.state}</StatusBadge>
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
