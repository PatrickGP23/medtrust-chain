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
import { SHIPMENTS } from "@/lib/medauth";

export const Route = createFileRoute("/shipments")({
  head: () => ({
    meta: [
      { title: "Shipments — MedAuth" },
      {
        name: "description",
        content:
          "Track medication shipments between manufacturers, distributors and pharmacies with ledger-verified custody handovers.",
      },
      { property: "og:title", content: "Shipments — MedAuth" },
      {
        property: "og:description",
        content: "Ledger-verified custody handovers across the medication supply chain.",
      },
    ],
  }),
  component: ShipmentsPage,
});

function ShipmentsPage() {
  return (
    <AppShell
      title="Shipments"
      subtitle="Custody handovers recorded on the MedAuth ledger."
      actions={<Button>Create shipment</Button>}
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Active and recent</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shipment</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Batches</TableHead>
                <TableHead className="text-right">Units</TableHead>
                <TableHead>ETA</TableHead>
                <TableHead className="text-right">State</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SHIPMENTS.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-xs">{s.id}</TableCell>
                  <TableCell className="font-medium">{s.from}</TableCell>
                  <TableCell>{s.to}</TableCell>
                  <TableCell className="font-mono text-xs">{s.batches}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {s.units.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{s.eta}</TableCell>
                  <TableCell className="text-right">
                    <StatusBadge tone={toneForState(s.state)}>{s.state}</StatusBadge>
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
