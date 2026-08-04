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
import { BATCHES } from "@/lib/medauth";

export const Route = createFileRoute("/batches")({
  head: () => ({
    meta: [
      { title: "Batch Registry — MedAuth" },
      {
        name: "description",
        content:
          "Register production batches, mint serial identities on the ledger and track release, transit and recall states.",
      },
      { property: "og:title", content: "Batch Registry — MedAuth" },
      {
        property: "og:description",
        content: "Production batches and their blockchain-minted serial identities.",
      },
    ],
  }),
  component: BatchesPage,
});

function BatchesPage() {
  return (
    <AppShell
      title="Batch registry"
      subtitle="Production batches and their minted serial identities."
      actions={<Button>Register batch</Button>}
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">All batches</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Batch ID</TableHead>
                <TableHead>Product</TableHead>
                <TableHead className="text-right">Units</TableHead>
                <TableHead>Released</TableHead>
                <TableHead>Expiry</TableHead>
                <TableHead className="text-right">State</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {BATCHES.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-mono text-xs">{b.id}</TableCell>
                  <TableCell className="font-medium">{b.product}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {b.units.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{b.released}</TableCell>
                  <TableCell className="text-muted-foreground">{b.expiry}</TableCell>
                  <TableCell className="text-right">
                    <StatusBadge tone={toneForState(b.state)}>{b.state}</StatusBadge>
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
