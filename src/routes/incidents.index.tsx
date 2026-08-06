import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Flag, MapPin, UserRound, Link2, Building2, Megaphone, Table2, Columns3, AlertTriangle, CheckCircle2, Search } from "lucide-react";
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
import { INCIDENTS, REGULATOR, type Incident, type IncidentStatus } from "@/lib/medauth";

export const Route = createFileRoute("/incidents/")({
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
const SEVERITIES = ["Low", "Medium", "High"] as const;

const regionOf = (i: Incident) => i.location.split(",").pop()!.trim();
const REGIONS = Array.from(new Set(INCIDENTS.map(regionOf))).sort();

function IncidentsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | IncidentStatus>("all");
  const [severity, setSeverity] = useState<"all" | (typeof SEVERITIES)[number]>("all");
  const [region, setRegion] = useState<string>("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [statuses, setStatuses] = useState<Record<string, IncidentStatus>>({});
  const [open, setOpen] = useState<Incident | null>(null);
  const [view, setView] = useState<"table" | "board">("table");
  const navigate = useNavigate();

  const statusOf = (i: Incident) => statuses[i.id] ?? i.status;

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INCIDENTS.filter((i) => filter === "all" || statusOf(i) === filter)
      .filter((i) => severity === "all" || i.severity === severity)
      .filter((i) => region === "all" || regionOf(i) === region)
      .filter((i) => (!from || i.date >= from) && (!to || i.date <= to))
      .filter(
        (i) =>
          !q ||
          [i.id, i.medication, i.batch, i.flaggedBy, i.location].some((v) =>
            v.toLowerCase().includes(q),
          ),
      );
  }, [query, filter, severity, region, from, to, statuses]);

  const all = INCIDENTS.map((i) => ({ i, s: statusOf(i) }));
  const stats = [
    { label: "Total reports", value: INCIDENTS.length, icon: Flag, hint: "All time" },
    {
      label: "Open investigations",
      value: all.filter((x) => x.s === "Open" || x.s === "Under investigation").length,
      icon: Search,
      hint: "Awaiting outcome",
    },
    {
      label: "Resolved this week",
      value: all.filter((x) => x.s === "Resolved").length,
      icon: CheckCircle2,
      hint: "Closed cases",
    },
    { label: "Alerts issued", value: REGULATOR.alertsIssued, icon: Megaphone, hint: "This month" },
  ];

  const priority = INCIDENTS.filter((i) => i.severity === "High" && statusOf(i) !== "Resolved").slice(0, 2);

  const clearFilters = () => {
    setQuery("");
    setFilter("all");
    setSeverity("all");
    setRegion("all");
    setFrom("");
    setTo("");
  };

  return (
    <AppShell
      title="Regulatory incident dashboard"
      subtitle="Every counterfeit flag raised across the MedAuth network."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="rounded-2xl shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <s.icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {priority.length > 0 ? (
        <Card className="mt-6 rounded-2xl border-destructive/30 bg-destructive-soft shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base text-destructive">
              <AlertTriangle className="size-4" /> Priority alerts ({priority.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {priority.map((i) => (
              <div
                key={i.id}
                className="rounded-xl border border-destructive/25 bg-card p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">
                    {i.medication} · <span className="font-mono text-xs">{i.batch}</span>
                  </p>
                  <StatusBadge tone="danger">{i.severity} severity</StatusBadge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {i.id} · {i.flaggedByRole} {i.flaggedBy} · {regionOf(i)} · {i.date}
                </p>
                <p className="mt-2 text-[13px] leading-snug text-foreground">{i.description}</p>
                <Button asChild size="sm" variant="destructive" className="mt-3">
                  <Link to="/incidents/$id" params={{ id: i.id }}>
                    Open investigation
                  </Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}

      <Card className="mt-6 rounded-2xl shadow-card">
        <CardHeader className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Flag className="size-4 text-primary" /> Incident queue ({rows.length})
            </CardTitle>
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
          </div>

          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ID, medication, batch, reporter"
              aria-label="Search incidents"
            />
            <Select value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
              <SelectTrigger aria-label="Filter by status">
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
            <Select value={severity} onValueChange={(v) => setSeverity(v as typeof severity)}>
              <SelectTrigger aria-label="Filter by severity">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All severities</SelectItem>
                {SEVERITIES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger aria-label="Filter by region">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All regions</SelectItem>
                {REGIONS.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2">
              <Input
                type="date"
                value={from}
                aria-label="From date"
                onChange={(e) => setFrom(e.target.value)}
              />
              <span className="text-xs text-muted-foreground">to</span>
              <Input
                type="date"
                value={to}
                aria-label="To date"
                onChange={(e) => setTo(e.target.value)}
              />
            </div>
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        </CardHeader>
        <CardContent className={view === "table" ? "overflow-x-auto" : ""}>
          {view === "table" ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report ID</TableHead>
                  <TableHead>Medication</TableHead>
                  <TableHead>Batch</TableHead>
                  <TableHead>Reported by</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Region</TableHead>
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
                    onClick={() => navigate({ to: "/incidents/$id", params: { id: i.id } })}
                  >
                    <TableCell className="font-mono text-xs">{i.id}</TableCell>
                    <TableCell className="font-medium">{i.medication}</TableCell>
                    <TableCell className="font-mono text-xs">{i.batch}</TableCell>
                    <TableCell className="text-sm">
                      {i.flaggedBy}
                      <span className="block text-xs text-muted-foreground">{i.flaggedByRole}</span>
                    </TableCell>
                    <TableCell className="text-sm">{i.date}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{regionOf(i)}</TableCell>
                    <TableCell>
                      <StatusBadge tone={toneForState(i.severity)}>{i.severity}</StatusBadge>
                    </TableCell>
                    <TableCell>
                      <StatusBadge tone={toneForState(statusOf(i))}>{statusOf(i)}</StatusBadge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        asChild
                        size="sm"
                        variant="ghost"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Link to="/incidents/$id" params={{ id: i.id }}>
                          View
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {rows.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={9}
                      className="py-10 text-center text-sm text-muted-foreground"
                    >
                      No incidents match your filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          ) : (
            <IncidentBoard
              rows={rows}
              statusOf={statusOf}
              onOpen={(i) => navigate({ to: "/incidents/$id", params: { id: i.id } })}
              onMove={(id, s) => {
                setStatuses((prev) => ({ ...prev, [id]: s }));
                toast.success(`${id} moved to ${s}`);
              }}
            />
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

const BOARD_COLUMNS: { title: string; drop: IncidentStatus; statuses: IncidentStatus[] }[] = [
  { title: "Open", drop: "Open", statuses: ["Open"] },
  { title: "Investigating", drop: "Under investigation", statuses: ["Under investigation", "Escalated"] },
  { title: "Resolved", drop: "Resolved", statuses: ["Resolved"] },
];

function IncidentBoard({
  rows,
  statusOf,
  onOpen,
  onMove,
}: {
  rows: Incident[];
  statusOf: (i: Incident) => IncidentStatus;
  onOpen: (i: Incident) => void;
  onMove: (id: string, status: IncidentStatus) => void;
}) {
  const [dragId, setDragId] = useState<string | null>(null);
  const [overCol, setOverCol] = useState<string | null>(null);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {BOARD_COLUMNS.map((col) => {
        const items = rows.filter((i) => col.statuses.includes(statusOf(i)));
        return (
          <section
            key={col.title}
            onDragOver={(e) => {
              e.preventDefault();
              setOverCol(col.title);
            }}
            onDragLeave={() => setOverCol((c) => (c === col.title ? null : c))}
            onDrop={(e) => {
              e.preventDefault();
              setOverCol(null);
              if (dragId) onMove(dragId, col.drop);
              setDragId(null);
            }}
            className={
              "rounded-xl border p-3 transition-colors " +
              (overCol === col.title
                ? "border-primary bg-primary-soft"
                : "border-border bg-muted/40")
            }
          >
            <header className="flex items-center justify-between px-1 pb-3">
              <h2 className="text-sm font-semibold text-foreground">{col.title}</h2>
              <span className="rounded-full bg-card px-2 py-0.5 text-xs font-medium text-muted-foreground">
                {items.length}
              </span>
            </header>
            <div className="space-y-3">
              {items.map((i) => (
                <div
                  key={i.id}
                  role="button"
                  tabIndex={0}
                  draggable
                  onDragStart={() => setDragId(i.id)}
                  onDragEnd={() => setDragId(null)}
                  onClick={() => onOpen(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpen(i);
                    }
                  }}
                  className={
                    "w-full cursor-grab rounded-xl border border-border bg-card p-3.5 text-left transition-colors hover:border-primary active:cursor-grabbing " +
                    (dragId === i.id ? "opacity-50" : "")
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{i.id}</span>
                    <StatusBadge tone={toneForState(i.severity)}>{i.severity}</StatusBadge>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-foreground">{i.medication}</p>
                  <p className="text-xs text-muted-foreground">{i.batch}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {i.flaggedBy} · {regionOf(i)} · {i.date}
                  </p>
                  <StatusBadge tone={toneForState(statusOf(i))} className="mt-2">
                    {statusOf(i)}
                  </StatusBadge>
                </div>
              ))}
              {items.length === 0 ? (
                <p className="rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                  Drop incidents here.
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
