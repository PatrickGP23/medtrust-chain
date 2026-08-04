import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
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
import { INVENTORY } from "@/lib/medauth";

export const Route = createFileRoute("/inventory")({
  head: () => ({
    meta: [
      { title: "Inventory — MedAuth" },
      {
        name: "description",
        content:
          "Pharmacy stock on hand with per-batch verification status, expiry dates and quarantined items.",
      },
      { property: "og:title", content: "Inventory — MedAuth" },
      {
        property: "og:description",
        content: "Stock on hand with per-batch verification status and expiry tracking.",
      },
    ],
  }),
  component: InventoryPage,
});

function InventoryPage() {
  return (
    <AppShell
      title="Inventory"
      subtitle="Stock on hand and its verification status."
      actions={<Button variant="outline">Export CSV</Button>}
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Shelf stock</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Batch</TableHead>
                <TableHead className="text-right">On hand</TableHead>
                <TableHead>Expiry</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {INVENTORY.map((r) => (
                <TableRow key={r.batch}>
                  <TableCell className="font-medium">{r.product}</TableCell>
                  <TableCell className="font-mono text-xs">{r.batch}</TableCell>
                  <TableCell className="text-right tabular-nums">{r.onHand}</TableCell>
                  <TableCell className="text-muted-foreground">{r.expiry}</TableCell>
                  <TableCell className="text-right">
                    <StatusBadge tone={r.verified ? "success" : "danger"}>
                      {r.verified ? "Verified" : "Quarantined"}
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
