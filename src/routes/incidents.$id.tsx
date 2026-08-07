import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  ClipboardList,
  History,
  Link2,
  MapPin,
  Megaphone,
  Send,
  UserRound,
  XCircle,
} from "lucide-react";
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
  DialogFooter,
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
import { toast } from "sonner";
import { INCIDENTS } from "@/lib/medauth";
import {
  demoIncidentFrom,
  markDemoReportAlerted,
  markDemoReportReviewed,
  useDemoReport,
} from "@/lib/use-demo-report";
import {
  addCaseEvent,
  addCaseNote,
  setCaseStatus,
  useIncidentState,
  type CaseStatus,
} from "@/lib/use-incident-state";

export const Route = createFileRoute("/incidents/$id")({
  head: () => ({
    meta: [
      { title: "Incident Detail — MedAuth" },
      {
        name: "description",
        content:
          "Full regulatory case file: report details, supply chain record, manufacturer response, investigation notes and case actions.",
      },
      { property: "og:title", content: "Incident Detail — MedAuth" },
      {
        property: "og:description",
        content: "Investigate a counterfeit report and issue public alerts from one case file.",
      },
    ],
  }),
  component: IncidentDetailPage,
});

const CASE_STATUSES: CaseStatus[] = [
  "Open",
  "Under investigation",
  "Resolved",
  "Escalated",
  "Closed",
];
const REGIONS = [
  { label: "Queensland", short: "QLD" },
  { label: "New South Wales", short: "NSW" },
  { label: "Victoria", short: "VIC" },
  { label: "Western Australia", short: "WA" },
  { label: "Nationwide", short: "national" },
];
const SEVERITIES = ["Low", "Medium", "High"] as const;

function IncidentDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const store = useIncidentState();
  const demoReport = useDemoReport();
  const incident =
    INCIDENTS.find((i) => i.id === id) ??
    (demoReport && demoIncidentFrom(demoReport).id === id ? demoIncidentFrom(demoReport) : undefined);

  const [note, setNote] = useState("");
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertRegion, setAlertRegion] = useState(REGIONS[0]!.short);
  const [alertSeverity, setAlertSeverity] = useState<(typeof SEVERITIES)[number]>("High");
  const [alertExpiry, setAlertExpiry] = useState("");

  if (!incident) {
    return (
      <AppShell title="Incident not found" subtitle="This case reference does not exist.">
        <Card className="rounded-2xl shadow-card">
          <CardContent className="space-y-4 py-10 text-center">
            <XCircle className="mx-auto size-10 text-destructive" />
            <p className="text-sm text-muted-foreground">
              No incident matches reference <span className="font-mono">{id}</span>.
            </p>
            <Button asChild className="w-full">
              <Link to="/incidents">Back to incident queue</Link>
            </Button>
          </CardContent>
        </Card>
      </AppShell>
    );
  }

  const status: CaseStatus = store.statuses[incident.id] ?? incident.status;
  const notes = store.notes[incident.id] ?? [];
  const events = store.events[incident.id] ?? [];

  const baseTimeline = [
    { id: "base-1", label: "Report received", detail: `${incident.flaggedByRole} ${incident.flaggedBy}`, timestamp: incident.date },
    { id: "base-2", label: "Case opened for triage", detail: incident.location, timestamp: incident.date },
    ...(incident.companyResponse
      ? [{ id: "base-3", label: "Manufacturer response logged", detail: "WISSEN Pharma Works", timestamp: incident.date }]
      : []),
  ];

  const issueAlert = () => {
    if (!alertMessage.trim() || !alertExpiry) {
      toast.error("Add an alert message and expiry date before issuing.");
      return;
    }
    addCaseEvent(
      incident.id,
      `Public alert issued (${alertSeverity})`,
      `${alertRegion} · expires ${alertExpiry}`,
    );
    if (demoReport && incident.id === demoIncidentFrom(demoReport).id) {
      markDemoReportAlerted(alertRegion);
    }
    setAlertOpen(false);
    setAlertMessage("");
    setAlertExpiry("");
    toast.success(`Public alert issued for ${alertRegion} region`);
  };

  return (
    <AppShell
      title={`Case ${incident.id}`}
      subtitle={`${incident.medication} · batch ${incident.batch}`}
    >
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link to="/incidents">
          <ArrowLeft className="size-4" /> Back to incident queue
        </Link>
      </Button>

      <div className="grid gap-6 lg:grid-cols-[7fr_3fr]">
        {/* Left column — 70% */}
        <div className="space-y-6">
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="flex flex-wrap items-center gap-2 text-base">
                <ClipboardList className="size-4 text-primary" /> Report details
                <StatusBadge tone={toneForState(status)}>{status}</StatusBadge>
                <StatusBadge tone={toneForState(incident.severity)}>
                  {incident.severity} severity
                </StatusBadge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="grid gap-2 rounded-xl border border-border bg-muted/40 p-4 sm:grid-cols-2">
                <p className="flex items-center gap-2 text-muted-foreground">
                  <UserRound className="size-4 shrink-0" />
                  {incident.flaggedBy} · {incident.flaggedByRole}
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-4 shrink-0" />
                  {incident.location}
                </p>
                <p className="text-muted-foreground">Reported {incident.date}</p>
                <p className="text-muted-foreground font-mono text-xs">Batch {incident.batch}</p>
              </div>
              <p className="text-foreground">{incident.description}</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Link2 className="size-4 text-primary" /> Supply chain timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="relative space-y-4 border-l-2 border-primary/25 pl-5">
                {incident.chain.map((c, idx) => (
                  <li key={idx} className="relative">
                    <span className="absolute -left-[27px] top-1 flex size-4 items-center justify-center rounded-full border-2 border-primary bg-card" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">{c.stage}</p>
                      <span className="font-mono text-xs text-muted-foreground">{c.hash}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {c.actor} · {c.timestamp}
                    </p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Building2 className="size-4 text-primary" /> Pharmaceutical company response
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="rounded-xl border border-border bg-muted/40 p-3 text-sm text-foreground">
                {incident.companyResponse ?? "No response received from the manufacturer yet."}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Investigation notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Label htmlFor="case-note">Add a note</Label>
              <Textarea
                id="case-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Record findings, inspection outcomes and next steps…"
              />
              <Button
                className="w-full sm:w-auto"
                onClick={() => {
                  if (!note.trim()) {
                    toast.error("Write a note before saving.");
                    return;
                  }
                  addCaseNote(incident.id, note.trim());
                  setNote("");
                  toast.success("Note added to the case file.");
                }}
              >
                Save note
              </Button>

              <ul className="space-y-3 pt-2">
                {notes.map((n) => (
                  <li key={n.id} className="rounded-xl border border-border p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-foreground">{n.author}</p>
                      <span className="text-xs text-muted-foreground">{n.timestamp}</span>
                    </div>
                    <p className="mt-1 text-sm text-foreground">{n.text}</p>
                  </li>
                ))}
                {notes.length === 0 ? (
                  <li className="rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                    No investigation notes recorded yet.
                  </li>
                ) : null}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Right column — 30% */}
        <div className="space-y-6">
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <History className="size-4 text-primary" /> Case timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="relative space-y-4 border-l-2 border-border pl-5">
                {[...events, ...baseTimeline].map((e) => (
                  <li key={e.id} className="relative">
                    <span className="absolute -left-[25px] top-1.5 size-3 rounded-full bg-primary" />
                    <p className="text-sm font-medium text-foreground">{e.label}</p>
                    {e.detail ? (
                      <p className="text-xs text-muted-foreground">{e.detail}</p>
                    ) : null}
                    <p className="text-xs text-muted-foreground">{e.timestamp}</p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Case actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Update status</Label>
                <Select
                  value={status}
                  onValueChange={(v) => {
                    setCaseStatus(incident.id, v as CaseStatus);
                    if (v === "Under investigation") {
                      markDemoReportReviewed();
                      toast.success(
                        `Case ${incident.id} is now Under Investigation — the reporter has been notified.`,
                      );
                    } else {
                      toast.success(`Case ${incident.id} marked "${v}".`);
                    }
                  }}
                >
                  <SelectTrigger className="w-full" aria-label="Update case status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CASE_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button variant="destructive" className="w-full" onClick={() => setAlertOpen(true)}>
                <Megaphone className="size-4" /> Issue public alert
              </Button>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  addCaseEvent(
                    incident.id,
                    "Manufacturer notified",
                    "WISSEN Pharma Works · response requested",
                  );
                  toast.success("Pharmaceutical company notified.");
                }}
              >
                <Send className="size-4" /> Notify pharmaceutical company
              </Button>

              <Button
                variant="secondary"
                className="w-full"
                onClick={() => {
                  setCaseStatus(incident.id, "Closed");
                  toast.success(`Case ${incident.id} closed.`);
                  navigate({ to: "/incidents" });
                }}
              >
                <CheckCircle2 className="size-4" /> Close case
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={alertOpen} onOpenChange={setAlertOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="size-5" /> Issue public alert
            </DialogTitle>
            <DialogDescription>
              Published to consumers, pharmacies and health professionals in the selected region.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="alert-message">Alert message</Label>
              <Textarea
                id="alert-message"
                rows={4}
                value={alertMessage}
                onChange={(e) => setAlertMessage(e.target.value)}
                placeholder={`Counterfeit ${incident.medication} (batch ${incident.batch}) identified. Do not dispense or consume.`}
              />
            </div>
            <div className="space-y-2">
              <Label>Region</Label>
              <Select value={alertRegion} onValueChange={setAlertRegion}>
                <SelectTrigger className="w-full" aria-label="Alert region">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {REGIONS.map((r) => (
                    <SelectItem key={r.short} value={r.short}>
                      {r.label} ({r.short})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Severity</Label>
              <Select
                value={alertSeverity}
                onValueChange={(v) => setAlertSeverity(v as (typeof SEVERITIES)[number])}
              >
                <SelectTrigger className="w-full" aria-label="Alert severity">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SEVERITIES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="alert-expiry">Expiry date</Label>
              <Input
                id="alert-expiry"
                type="date"
                value={alertExpiry}
                onChange={(e) => setAlertExpiry(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => setAlertOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" className="w-full sm:w-auto" onClick={issueAlert}>
              Issue alert
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
