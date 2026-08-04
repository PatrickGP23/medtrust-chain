import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Flag, MapPin, UserRound, Link2, Building2, Megaphone, Table2, Columns3 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge, toneForState } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { INCIDENTS, type Incident, type IncidentStatus } from "@/lib/medauth";

export const Route = createFileRoute("/incidents")({
  head: () => ({
    meta: [
      { title: "Incident Management — MedAuth" },
      {
        name: "description",
        content:
          "Regulatory incident queue: triage counterfeit flags, review supply chain records and company responses, and issue public alerts.",
      },
      { property: "og:title", content: "Incident Management — MedAuth" },
      {
        property: "og:description",
        content: "Triage counterfeit flags and manage investigations across the network.",
      },
    ],
  }),
  component: IncidentsPage,
});

const STATUSES: IncidentStatus[] = ["Open", "Under investigation", "Resolved", "Escalated"];

function IncidentsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | IncidentStatus>("all");
  const [statuses, setStatuses] = useState<Record<string, IncidentStatus>>({});
  const [open, setOpen] = useState<Incident | null>(null);
  const [view, setView] = useState<"table" | "board">("table");

  const statusOf = (i: Incident) => statuses[i.id] ?? i.status;

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INCIDENTS.filter((i) => filter === "all" || statusOf(i) === filter).filter(
      (i) =>
        !q ||
        [i.id, i.medication, i.batch, i.flaggedBy, i.location].some((v) =>
          v.toLowerCase().includes(q),
        ),
    );
  }, [query, filter, statuses]);

  return (
    <AppShell
      title="Incident management"
      subtitle="Every counterfeit flag raised across the MedAuth network."
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <Flag className="size-4 text-primary" /> Flag queue ({rows.length})
          </CardTitle>
          <div className="flex flex-wrap gap-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search flags"
              className="sm:w-56"
            />
            <div className="flex items-center rounded-lg border border-border bg-card p-0.5">
              <button
                type="button"
                onClick={() => setView("table")}
                aria-pressed={view === "table"}
                className={
                  "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors " +
                  (view === "table"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground")
                }
              >
                <Table2 className="size-3.5" /> Table
              </button>
              <button
                type="button"
                onClick={() => setView("board")}
                aria-pressed={view === "board"}
                className={
                  "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors " +
                  (view === "board"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground")
                }
              >
                <Columns3 className="size-3.5" /> Board
              </button>
            </div>
            <Select value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
              <SelectTrigger className="sm:w-52">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                {STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className={view === "table" ? "overflow-x-auto" : ""}>
          {view === "table" ? (
            <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Flag ID</TableHead>
                <TableHead>Medication</TableHead>
                <TableHead>Flagged by</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((i) => (
                <TableRow
                  key={i.id}
                  className="cursor-pointer"
                  onClick={() => setOpen(i)}
                >
                  <TableCell className="font-mono text-xs">{i.id}</TableCell>
                  <TableCell className="font-medium">
                    {i.medication}
                    <span className="block text-xs text-muted-foreground">{i.batch}</span>
                  </TableCell>
                  <TableCell className="text-sm">
                    {i.flaggedBy}
                    <span className="block text-xs text-muted-foreground">{i.flaggedByRole}</span>
                  </TableCell>
                  <TableCell className="text-sm">{i.date}</TableCell>
                  <TableCell>
                    <StatusBadge tone={toneForState(i.severity)}>{i.severity}</StatusBadge>
                  </TableCell>
                  <TableCell>
                    <StatusBadge tone={toneForState(statusOf(i))}>{statusOf(i)}</StatusBadge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpen(i);
                      }}
                    >
                      Open investigation
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                    No flags match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
            </>
          ) : (
            <IncidentBoard rows={rows} statusOf={statusOf} onOpen={setOpen} />
          )}
        </CardContent>
      </Card>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          {open && (
            <InvestigationDetail
              incident={open}
              status={statusOf(open)}
              onStatus={(s) => setStatuses((prev) => ({ ...prev, [open.id]: s }))}
            />
          )}
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}

const BOARD_COLUMNS: { title: string; statuses: IncidentStatus[] }[] = [
  { title: "Open", statuses: ["Open"] },
  { title: "Investigating", statuses: ["Under investigation", "Escalated"] },
  { title: "Resolved", statuses: ["Resolved"] },
];

function IncidentBoard({
  rows,
  statusOf,
  onOpen,
}: {
  rows: Incident[];
  statusOf: (i: Incident) => IncidentStatus;
  onOpen: (i: Incident) => void;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {BOARD_COLUMNS.map((col) => {
        const items = rows.filter((i) => col.statuses.includes(statusOf(i)));
        return (
          <section key={col.title} className="rounded-xl border border-border bg-muted/40 p-3">
            <header className="flex items-center justify-between px-1 pb-3">
              <h2 className="text-sm font-semibold text-foreground">{col.title}</h2>
              <span className="rounded-full bg-card px-2 py-0.5 text-xs font-medium text-muted-foreground">
                {items.length}
              </span>
            </header>
            <div className="space-y-3">
              {items.map((i) => (
                <button
                  key={i.id}
                  type="button"
                  onClick={() => onOpen(i)}
                  className="w-full rounded-xl border border-border bg-card p-3.5 text-left transition-colors hover:border-primary"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{i.id}</span>
                    <StatusBadge tone={toneForState(i.severity)}>{i.severity}</StatusBadge>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-foreground">{i.medication}</p>
                  <p className="text-xs text-muted-foreground">{i.batch}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {i.flaggedBy} · {i.date}
                  </p>
                  <StatusBadge tone={toneForState(statusOf(i))} className="mt-2">
                    {statusOf(i)}
                  </StatusBadge>
                </button>
              ))}
              {items.length === 0 ? (
                <p className="rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                  Nothing here.
                </p>
              ) : null}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function InvestigationDetail({
  incident,
  status,
  onStatus,
}: {
  incident: Incident;
  status: IncidentStatus;
  onStatus: (s: IncidentStatus) => void;
}) {
  const [notes, setNotes] = useState("");

  return (
    <>
      <DialogHeader>
        <DialogTitle className="flex flex-wrap items-center gap-2">
          Investigation {incident.id}
          <StatusBadge tone={toneForState(status)}>{status}</StatusBadge>
        </DialogTitle>
        <DialogDescription>
          {incident.medication} · batch {incident.batch}
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-5">
        <section className="grid gap-2 rounded-xl border border-border bg-muted/40 p-4 text-sm sm:grid-cols-2">
          <p className="flex items-center gap-2 text-muted-foreground">
            <UserRound className="size-4 shrink-0" />
            {incident.flaggedBy} · {incident.flaggedByRole}
          </p>
          <p className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="size-4 shrink-0" />
            {incident.location}
          </p>
          <p className="text-muted-foreground">Raised {incident.date}</p>
          <p className="text-muted-foreground">Severity: {incident.severity}</p>
          <p className="sm:col-span-2 text-foreground">{incident.description}</p>
        </section>

        <section>
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <Link2 className="size-4 text-primary" /> Supply chain record
          </h3>
          <ol className="space-y-2">
            {incident.chain.map((c, idx) => (
              <li key={idx} className="rounded-xl border border-border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium">{c.stage}</p>
                  <span className="font-mono text-xs text-muted-foreground">{c.hash}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {c.actor} · {c.timestamp}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <Building2 className="size-4 text-primary" /> Pharma company response
          </h3>
          <p className="rounded-xl border border-border bg-muted/40 p-3 text-sm text-foreground">
            {incident.companyResponse ?? "No response received from the manufacturer yet."}
          </p>
        </section>

        <section className="space-y-2">
          <Label htmlFor="notes">Investigation notes</Label>
          <Textarea
            id="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Record findings, inspection outcomes and next steps…"
          />
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              if (!notes.trim()) return;
              toast.success("Investigation note saved to the case file.");
              setNotes("");
            }}
          >
            Save note
          </Button>
        </section>

        <section className="flex flex-wrap items-end gap-3 border-t border-border pt-4">
          <div className="space-y-2">
            <Label>Change status</Label>
            <Select
              value={status}
              onValueChange={(v) => {
                onStatus(v as IncidentStatus);
                toast.success(`Case ${incident.id} marked "${v}".`);
              }}
            >
              <SelectTrigger className="w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            variant="destructive"
            onClick={() => toast.success(`Public alert drafted for ${incident.medication}.`)}
          >
            <Megaphone className="size-4" /> Issue public alert
          </Button>
        </section>
      </div>
    </>
  );
}
