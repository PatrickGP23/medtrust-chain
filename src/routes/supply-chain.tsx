import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Factory, Warehouse, Truck, Store, User, Plus, type LucideIcon } from "lucide-react";
import { AppShell } from "@/components/app-shell";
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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { PHARMA_BATCHES, SUPPLY_EVENTS, type SupplyEvent } from "@/lib/medauth";

export const Route = createFileRoute("/supply-chain")({
  head: () => ({
    meta: [
      { title: "Supply Chain Events — MedAuth" },
      {
        name: "description",
        content:
          "Follow a batch from manufacture to consumer with blockchain-hashed supply chain events.",
      },
      { property: "og:title", content: "Supply Chain Events — MedAuth" },
      {
        property: "og:description",
        content: "Timeline of manufacture, warehouse, distribution, pharmacy and consumer events.",
      },
    ],
  }),
  component: SupplyChainPage,
});

const STAGE_ICON: Record<SupplyEvent["stage"], LucideIcon> = {
  Manufacture: Factory,
  Warehouse: Warehouse,
  Distribution: Truck,
  Pharmacy: Store,
  Consumer: User,
};

const STAGES: SupplyEvent["stage"][] = [
  "Manufacture",
  "Warehouse",
  "Distribution",
  "Pharmacy",
  "Consumer",
];

const TRACKED: string[] = Object.keys(SUPPLY_EVENTS);

function randomHash() {
  const hex = "0123456789abcdef";
  const pick = (n: number) =>
    Array.from({ length: n }, () => hex[Math.floor(Math.random() * 16)]).join("");
  return `0x${pick(6)}…${pick(4)}`;
}

function SupplyChainPage() {
  const [batch, setBatch] = useState<string>(TRACKED[0] ?? "");
  const [events, setEvents] = useState<Record<string, SupplyEvent[]>>(SUPPLY_EVENTS);
  const [open, setOpen] = useState(false);

  const timeline = events[batch] ?? [];
  const reached = new Set(timeline.map((e) => e.stage));

  function addEvent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const target = String(data.get("batch") ?? batch);
    const next: SupplyEvent = {
      id: `EV-${Math.floor(9000 + Math.random() * 999)}`,
      stage: String(data.get("stage")) as SupplyEvent["stage"],
      type: String(data.get("type") ?? "Shipped"),
      location: String(data.get("location") ?? ""),
      timestamp: String(data.get("timestamp") ?? "").replace("T", " "),
      notes: String(data.get("notes") ?? ""),
      hash: randomHash(),
    };
    setEvents((prev) => ({ ...prev, [target]: [...(prev[target] ?? []), next] }));
    setBatch(target);
    setOpen(false);
    toast.success("Supply chain event recorded", {
      description: `${next.id} written to the ledger as ${next.hash}.`,
    });
  }

  return (
    <AppShell
      title="Supply chain events"
      subtitle="Every custody change is written to the ledger with an immutable hash."
      actions={
        <Button onClick={() => setOpen(true)}>
          <Plus className="size-4" /> Add supply chain event
        </Button>
      }
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
          <CardTitle className="text-base">Batch journey</CardTitle>
          <Select value={batch} onValueChange={setBatch}>
            <SelectTrigger className="w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TRACKED.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {STAGES.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <span
                  className={
                    reached.has(s)
                      ? "rounded-full border border-accent/20 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent"
                      : "rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground"
                  }
                >
                  {s}
                </span>
                {i < STAGES.length - 1 && (
                  <span className="h-px w-6 bg-border" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <ol className="relative space-y-6 border-l border-border pl-8">
            {timeline.map((ev) => {
              const Icon = STAGE_ICON[ev.stage];
              return (
                <li key={ev.id} className="relative">
                  <span className="absolute -left-[43px] flex size-7 items-center justify-center rounded-full bg-primary-soft text-primary ring-4 ring-background">
                    <Icon className="size-3.5" />
                  </span>
                  <div className="rounded-xl border border-border p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">
                        {ev.stage} · {ev.type}
                      </p>
                      <p className="text-xs text-muted-foreground">{ev.timestamp}</p>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{ev.location}</p>
                    {ev.notes ? (
                      <p className="mt-2 text-sm text-foreground">{ev.notes}</p>
                    ) : null}
                    <p className="mt-3 font-mono text-xs text-muted-foreground">
                      Ledger hash: {ev.hash}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add supply chain event</DialogTitle>
            <DialogDescription>
              The event is hashed and appended to the batch ledger.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={addEvent} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="sc-batch">Batch</Label>
                <select
                  id="sc-batch"
                  name="batch"
                  defaultValue={batch}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  {PHARMA_BATCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.id}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sc-stage">Stage</Label>
                <select
                  id="sc-stage"
                  name="stage"
                  defaultValue="Distribution"
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  {STAGES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="sc-type">Event type</Label>
                <select
                  id="sc-type"
                  name="type"
                  defaultValue="Shipped"
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option>Shipped</option>
                  <option>Received</option>
                  <option>Inspected</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sc-time">Timestamp</Label>
                <Input id="sc-time" name="timestamp" type="datetime-local" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sc-location">Location</Label>
              <Input id="sc-location" name="location" required placeholder="Warehouse, hub or site" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sc-notes">Notes</Label>
              <Textarea id="sc-notes" name="notes" rows={3} placeholder="Seal numbers, conditions, observations" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Record event</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
