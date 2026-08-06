import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Download,
  Eye,
  FileText,
  Loader2,
  Share2,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { COMPLIANCE_REPORTS, REGIONS, REGULATOR } from "@/lib/medauth";

export const Route = createFileRoute("/compliance")({
  head: () => ({
    meta: [
      { title: "Compliance Reports — MedAuth" },
      {
        name: "description",
        content:
          "Generate and download regulatory compliance reports covering flag volume, confirmed counterfeits and regional breakdowns.",
      },
      { property: "og:title", content: "Compliance Reports — MedAuth" },
      {
        property: "og:description",
        content: "Regulatory compliance reporting by date range, region and report type.",
      },
    ],
  }),
  component: CompliancePage,
});

const REPORT_TYPES = [
  "Monthly Summary",
  "Incident Detail",
  "Counterfeit Alert History",
  "Pharmaceutical Company Compliance",
] as const;

type ReportType = (typeof REPORT_TYPES)[number];

type Row = {
  id: string;
  type: ReportType;
  period: string;
  region: string;
  generatedBy: string;
  date: string;
  totalFlags: number;
  confirmed: number;
};

const SEED_TYPES: ReportType[] = [
  "Monthly Summary",
  "Monthly Summary",
  "Incident Detail",
  "Counterfeit Alert History",
];

const SEED: Row[] = COMPLIANCE_REPORTS.map((r, idx) => ({
  ...r,
  type: SEED_TYPES[idx % SEED_TYPES.length]!,
  generatedBy: idx % 2 === 0 ? REGULATOR.name : "A. Whitfield",
}));

function CompliancePage() {
  const [reports, setReports] = useState<Row[]>(SEED);
  const [from, setFrom] = useState("2026-07-01");
  const [to, setTo] = useState("2026-07-31");
  const [regions, setRegions] = useState<string[]>(["Queensland"]);
  const [type, setType] = useState<ReportType>("Monthly Summary");
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<Row | null>(null);

  const totalFlags = reports.reduce((n, r) => n + r.totalFlags, 0);
  const confirmed = reports.reduce((n, r) => n + r.confirmed, 0);
  const rate = totalFlags ? ((confirmed / totalFlags) * 100).toFixed(1) : "0.0";

  const summary = [
    { label: "Total flags", value: String(totalFlags), hint: "Across all reports", icon: ShieldAlert },
    { label: "Counterfeit confirmed", value: String(confirmed), hint: "Verified by inspection", icon: ShieldCheck },
    { label: "Confirmation rate", value: `${rate}%`, hint: "Confirmed / flagged", icon: TrendingUp },
  ];

  const toggleRegion = (r: string) =>
    setRegions((prev) => (prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]));

  function generate() {
    if (!from || !to) {
      toast.error("Choose a start and end date.");
      return;
    }
    if (regions.length === 0) {
      toast.error("Select at least one region.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const seq = String(reports.length + 1).padStart(2, "0");
      setReports((prev) => [
        {
          id: `RPT-2026-${seq}`,
          type,
          period: `${from} → ${to}`,
          region: regions.join(", "),
          generatedBy: REGULATOR.name,
          date: new Date().toISOString().slice(0, 10),
          totalFlags: 22 + regions.length * 3,
          confirmed: 7 + regions.length,
        },
        ...prev,
      ]);
      setLoading(false);
      toast.success(`${type} report generated.`);
    }, 1400);
  }

  return (
    <AppShell
      title="Compliance reports"
      subtitle="Statutory reporting on counterfeit activity across the network."
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileText className="size-4 text-primary" /> Generate new report
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="from">From</Label>
              <Input id="from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">To</Label>
              <Input id="to" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
            </div>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-foreground">
              Regions ({regions.length} selected)
            </legend>
            <div className="grid gap-2 rounded-xl border border-border bg-muted/40 p-3 sm:grid-cols-2">
              {REGIONS.map((r) => (
                <label
                  key={r}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2 text-sm text-foreground"
                >
                  <Checkbox checked={regions.includes(r)} onCheckedChange={() => toggleRegion(r)} />
                  {r}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="space-y-2">
            <Label>Report type</Label>
            <RadioGroup
              value={type}
              onValueChange={(v) => setType(v as ReportType)}
              className="gap-2"
            >
              {REPORT_TYPES.map((t) => (
                <label
                  key={t}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-border px-3 text-sm text-foreground has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary-soft"
                >
                  <RadioGroupItem value={t} id={`type-${t}`} />
                  {t}
                </label>
              ))}
            </RadioGroup>
          </div>

          <Button className="w-full sm:w-auto" onClick={generate} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Generating report…
              </>
            ) : (
              <>
                <FileText className="size-4" /> Generate report
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {summary.map((s) => (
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

      <Card className="mt-6 rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Generated reports ({reports.length})</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Generated by</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Total flags</TableHead>
                <TableHead className="text-right">Confirmed counterfeit</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono text-xs">{r.id}</TableCell>
                  <TableCell className="text-sm font-medium">{r.type}</TableCell>
                  <TableCell className="text-sm">{r.period}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{r.region}</TableCell>
                  <TableCell className="text-sm">{r.generatedBy}</TableCell>
                  <TableCell className="text-sm">{r.date}</TableCell>
                  <TableCell className="text-right">{r.totalFlags}</TableCell>
                  <TableCell className="text-right">{r.confirmed}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toast.success(`${r.id}.pdf downloaded (placeholder).`)}
                      >
                        <Download className="size-4" /> PDF
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => setView(r)}>
                        <Eye className="size-4" /> View
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => toast.success(`Share link for ${r.id} copied.`)}
                      >
                        <Share2 className="size-4" /> Share
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!view} onOpenChange={(o) => !o && setView(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          {view ? (
            <>
              <DialogHeader>
                <DialogTitle>{view.type}</DialogTitle>
                <DialogDescription>
                  {view.id} · {view.period}
                </DialogDescription>
              </DialogHeader>
              <dl className="grid gap-3 rounded-xl border border-border bg-muted/40 p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">Region</dt>
                  <dd className="font-medium text-foreground">{view.region}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Generated by</dt>
                  <dd className="font-medium text-foreground">{view.generatedBy}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Generated on</dt>
                  <dd className="font-medium text-foreground">{view.date}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Total flags</dt>
                  <dd className="font-medium text-foreground">{view.totalFlags}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Confirmed counterfeit</dt>
                  <dd className="font-medium text-foreground">{view.confirmed}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Confirmation rate</dt>
                  <dd className="font-medium text-foreground">
                    {((view.confirmed / view.totalFlags) * 100).toFixed(1)}%
                  </dd>
                </div>
              </dl>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  className="w-full sm:w-auto"
                  onClick={() => toast.success(`${view.id}.pdf downloaded (placeholder).`)}
                >
                  <Download className="size-4" /> Download PDF
                </Button>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() => toast.success(`Share link for ${view.id} copied.`)}
                >
                  <Share2 className="size-4" /> Share
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
