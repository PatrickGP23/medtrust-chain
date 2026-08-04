import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge, toneForState } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  BATCHES,
  PHARMA_BATCHES,
  PRODUCTS,
  SUPPLY_EVENTS,
  type PharmaBatch,
} from "@/lib/medauth";
import { useRole } from "@/lib/use-role";

export const Route = createFileRoute("/batches")({
  head: () => ({
    meta: [
      { title: "Batch Management — MedAuth" },
      {
        name: "description",
        content:
          "Register production batches, mint serial identities on the ledger and track active, expired, flagged and recalled states.",
      },
      { property: "og:title", content: "Batch Management — MedAuth" },
      {
        property: "og:description",
        content: "Production batches and their blockchain-minted serial identities.",
      },
    ],
  }),
  component: BatchesPage,
});

function BatchesPage() {
  const { roleId } = useRole();
  if (roleId === "manufacturer") return <PharmaBatches />;

  return (
    <AppShell
      title="Batch registry"
      subtitle="Production batches and their minted serial identities."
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

function PharmaBatches() {
  const [batches, setBatches] = useState<PharmaBatch[]>(PHARMA_BATCHES);
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<PharmaBatch | null>(null);

  function register(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const next: PharmaBatch = {
      id: String(d.get("batch") ?? ""),
      product: String(d.get("product") ?? ""),
      manufactured: String(d.get("manufactured") ?? ""),
      expiry: String(d.get("expiry") ?? ""),
      status: "Active",
      barcode: String(Math.floor(8900000000000 + Math.random() * 99999999)),
      warehouse: String(d.get("warehouse") ?? ""),
      quantity: Number(d.get("quantity") ?? 0),
    };
    setBatches((b) => [next, ...b]);
    setOpen(false);
    toast.success(`Batch ${next.id} registered`, {
      description: `${next.quantity.toLocaleString()} serials minted on the ledger.`,
    });
  }

  return (
    <AppShell
      title="Batch management"
      subtitle="Register batches, mint serials and monitor batch status."
      actions={
        <Button onClick={() => setOpen(true)}>
          <Plus className="size-4" /> Register new batch
        </Button>
      }
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Company batches</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Batch ID</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Manufacture date</TableHead>
                <TableHead>Expiry date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Barcode</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {batches.map((b) => (
                <TableRow key={b.id} className="cursor-pointer" onClick={() => setViewing(b)}>
                  <TableCell className="font-mono text-xs">
                    <span className="flex items-center gap-2">
                      <StatusDot status={b.status} />
                      {b.id}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium">{b.product}</TableCell>
                  <TableCell className="text-muted-foreground">{b.manufactured}</TableCell>
                  <TableCell className="text-muted-foreground">{b.expiry}</TableCell>
                  <TableCell>
                    <StatusBadge tone={toneForState(b.status)}>{b.status}</StatusBadge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{b.barcode}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setViewing(b);
                      }}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Register new batch</DialogTitle>
            <DialogDescription>
              A unique serial identity is minted for every unit in the batch.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={register} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="product">Product</Label>
              <select
                id="product"
                name="product"
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="batch">Batch number</Label>
                <Input id="batch" name="batch" required placeholder="AMX-2405-E" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" name="quantity" type="number" min={1} defaultValue={10000} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="manufactured">Manufacture date</Label>
                <Input id="manufactured" name="manufactured" type="date" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry date</Label>
                <Input id="expiry" name="expiry" type="date" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="warehouse">Warehouse origin</Label>
              <Input id="warehouse" name="warehouse" required placeholder="Northgate WH-1" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Register batch</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewing} onOpenChange={(o) => !o && setViewing(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {viewing ? <StatusDot status={viewing.status} /> : null}
              {viewing?.id}
            </DialogTitle>
            <DialogDescription>{viewing?.product}</DialogDescription>
          </DialogHeader>

          <dl className="grid gap-3 rounded-xl border border-border bg-muted/40 p-4 text-sm sm:grid-cols-2">
            {[
              ["Manufactured", viewing?.manufactured],
              ["Expiry", viewing?.expiry],
              ["Status", viewing?.status],
              ["Barcode", viewing?.barcode],
              ["Warehouse origin", viewing?.warehouse],
              ["Quantity", viewing?.quantity.toLocaleString()],
            ].map(([k, v]) => (
              <div key={String(k)} className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-right font-medium text-foreground">{v}</dd>
              </div>
            ))}
          </dl>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Full supply chain record
            </p>
            {viewing && (SUPPLY_EVENTS[viewing.id]?.length ?? 0) > 0 ? (
              <ol className="mt-3 space-y-3">
                {SUPPLY_EVENTS[viewing.id]!.map((e) => (
                  <li key={e.id} className="rounded-xl border border-border p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">
                        {e.stage} · {e.type}
                      </p>
                      <span className="text-xs text-muted-foreground">{e.timestamp}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{e.location}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{e.notes}</p>
                    <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">{e.hash}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 rounded-xl border border-dashed border-border p-4 text-sm text-muted-foreground">
                No custody events recorded on the ledger for this batch yet.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>

    </AppShell>
  );
}

const DOT_TONES: Record<PharmaBatch["status"], { className: string; label: string }> = {
  Active: { className: "bg-accent", label: "Active" },
  Flagged: { className: "bg-destructive animate-pulse", label: "Flagged" },
  Recalled: { className: "bg-destructive", label: "Recalled" },
  Expired: { className: "bg-muted-foreground", label: "Expired" },
};

function StatusDot({ status }: { status: PharmaBatch["status"] }) {
  const tone = DOT_TONES[status];
  return (
    <span
      className={cn("inline-block size-2.5 shrink-0 rounded-full", tone.className)}
      title={tone.label}
      aria-hidden="true"
    />
  );
}
