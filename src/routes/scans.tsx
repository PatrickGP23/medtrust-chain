import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { StatusBadge, toneForState } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SCANS, VERDICT_META } from "@/lib/medauth";

export const Route = createFileRoute("/scans")({
  head: () => ({
    meta: [
      { title: "Scan History — MedAuth" },
      {
        name: "description",
        content:
          "Review every MedAuth barcode verification with its verdict, scanning party and timestamp.",
      },
      { property: "og:title", content: "Scan History — MedAuth" },
      {
        property: "og:description",
        content: "Audit trail of medication authentication scans across the supply chain.",
      },
    ],
  }),
  component: ScansPage,
});

function ScansPage() {
  return (
    <AppShell title="Scan history" subtitle="Every verification recorded against the ledger.">
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Recent scans</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Scan ID</TableHead>
                <TableHead>Barcode</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Scanned by</TableHead>
                <TableHead>When</TableHead>
                <TableHead className="text-right">Verdict</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SCANS.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-xs">{s.id}</TableCell>
                  <TableCell className="font-mono text-xs">{s.barcode}</TableCell>
                  <TableCell className="font-medium">{s.product}</TableCell>
                  <TableCell className="text-muted-foreground">{s.scannedBy}</TableCell>
                  <TableCell className="text-muted-foreground">{s.timestamp}</TableCell>
                  <TableCell className="text-right">
                    <StatusBadge tone={toneForState(s.status)}>
                      {VERDICT_META[s.status].label}
                    </StatusBadge>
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
