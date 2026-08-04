import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { FileText, Download, ShieldAlert, ShieldCheck, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { COMPLIANCE_REPORTS, REGIONS, type ComplianceReport } from "@/lib/medauth";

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
        content: "Regulatory compliance reporting by date range and region.",
      },
    ],
  }),
  component: CompliancePage,
});

function CompliancePage() {
  const [reports, setReports] = useState<ComplianceReport[]>(COMPLIANCE_REPORTS);
  const [from, setFrom] = useState("2026-07-01");
  const [to, setTo] = useState("2026-07-31");
  const [region, setRegion] = useState("Queensland");

  const totalFlags = reports.reduce((n, r) => n + r.totalFlags, 0);
  const confirmed = reports.reduce((n, r) => n + r.confirmed, 0);
  const rate = totalFlags ? ((confirmed / totalFlags) * 100).toFixed(1) : "0.0";

  const summary = [
    { label: "Total flags", value: String(totalFlags), hint: "Across all reports", icon: ShieldAlert },
    { label: "Counterfeit confirmed", value: String(confirmed), hint: "Verified by inspection", icon: ShieldCheck },
    { label: "Confirmation rate", value: `${rate}%`, hint: "Confirmed / flagged", icon: TrendingUp },
    { label: "Reports on file", value: String(reports.length), hint: "Downloadable PDFs", icon: FileText },
  ];

  function generate() {
    const id = `RPT-${from.replace(/-/g, "").slice(2)}`;
    setReports((prev) => [
      {
        id,
        date: new Date().toISOString().slice(0, 10),
        region,
        totalFlags: 22,
        confirmed: 7,
        period: `${from} → ${to}`,
      },
      ...prev,
    ]);
    toast.success(`Compliance report generated for ${region}.`);
  }

  return (
    <AppShell
      title="Compliance reports"
      subtitle="Statutory reporting on counterfeit activity across the network."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
          <CardTitle className="text-base">Generate report</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-end gap-4">
          <div className="space-y-2">
            <Label htmlFor="from">From</Label>
            <Input id="from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="to">To</Label>
            <Input id="to" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Region</Label>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger className="w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {REGIONS.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={generate}>
            <FileText className="size-4" /> Generate report
          </Button>
        </CardContent>
      </Card>

      <Card className="mt-6 rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Report library</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Region</TableHead>
                <TableHead className="text-right">Total flags</TableHead>
                <TableHead className="text-right">Counterfeit confirmed</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="text-sm">{r.date}</TableCell>
                  <TableCell className="font-medium">{r.period}</TableCell>
                  <TableCell className="text-sm">{r.region}</TableCell>
                  <TableCell className="text-right">{r.totalFlags}</TableCell>
                  <TableCell className="text-right">{r.confirmed}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toast.success(`${r.id}.pdf downloaded (placeholder).`)}
                    >
                      <Download className="size-4" /> PDF
                    </Button>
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
