import { useState } from "react";
import { AlertTriangle, Plus } from "lucide-react";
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
import { PHARMA_BATCHES, PRODUCTS, SUPPLY_EVENTS, type PharmaBatch } from "@/lib/medauth";

const DOT_TONES: Record<PharmaBatch["status"], { className: string; label: string }> = {
  Active: { className: "bg-accent", label: "Active" },
  Flagged: { className: "bg-destructive animate-pulse", label: "Flagged" },
  Recalled: { className: "bg-destructive", label: "Recalled" },
  Expired: { className: "bg-muted-foreground", label: "Expired" },
};

export function StatusDot({ status }: { status: PharmaBatch["status"] }) {
  const tone = DOT_TONES[status];
  return (
    <span
      className={cn("inline-block size-2.5 shrink-0 rounded-full", tone.className)}
      title={tone.label}
      aria-hidden="true"
    />
  );
}

export function PharmaBatchesPanel() {
  const [batches, setBatches] = useState<PharmaBatch[]>(PHARMA_BATCHES);
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<PharmaBatch | null>(null);

  const flagged = batches.filter((b) => b.status === "Flagged" || b.status === "Recalled");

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
      chainStatus: "Pending",
      reports: 0,
    };
    setBatches((b) => [next, ...b]);
    setOpen(false);
    toast.success(`Batch ${next.id} registered`, {
      description: `${next.quantity.toLocaleString()} serials queued for minting.`,
    });
  }

  return (
    <div className="space-y-6">
      {flagged.length > 0 ? (
        <Card className="rounded-2xl border-destructive/30 bg-destructive-soft shadow-card">
          <CardContent className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
              <div>
                <p className="text-sm font-semibold text-destructive">
                  {flagged.length} batch{flagged.length > 1 ? "es" : ""} require immediate attention
                </p>
                <p className="text-xs text-destructive/80">
                  {flagged.map((b) => `${b.id} (${b.status})`).join(" · ")}
                </p>
              </div>
            </div>
            <Button
              variant="destructive"
              size="sm"
              className="shrink-0"
              onClick={() => setViewing(flagged[0]!)}
            >
              Review flagged batch
            </Button>
          </CardContent>
        </Card>
      ) : null}

      <Card className="rounded-2xl shadow-card">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base">Registered batches ({batches.length})</CardTitle>
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="size-4" /> Register new batch
          </Button>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Batch ID</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Manufacture date</TableHead>
                <TableHead>Expiry date</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead>Origin warehouse</TableHead>
                <TableHead>Blockchain status</TableHead>
                <TableHead className="text-right">Reports</TableHead>
                <TableHead>Status</TableHead>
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
                  <TableCell className="text-right tabular-nums">
                    {b.quantity.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{b.warehouse}</TableCell>
                  <TableCell>
                    <StatusBadge tone={toneForState(b.chainStatus)}>{b.chainStatus}</StatusBadge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{b.reports}</TableCell>
                  <TableCell>
                    <StatusBadge tone={toneForState(b.status)}>{b.status}</StatusBadge>
                  </TableCell>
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
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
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
                className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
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
              <Label htmlFor="warehouse">Origin warehouse</Label>
              <Input id="warehouse" name="warehouse" required placeholder="Northgate WH-1" />
            </div>
            <DialogFooter className="gap-2 sm:gap-2">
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
              ["Blockchain status", viewing?.chainStatus],
              ["Reports", String(viewing?.reports ?? 0)],
              ["Barcode", viewing?.barcode],
              ["Origin warehouse", viewing?.warehouse],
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
                    <p className="text-sm text-foreground">{e.notes}</p>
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
    </div>
  );
}
