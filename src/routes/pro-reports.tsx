import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { HCP, PATIENT_CHECKS, VERDICT_META } from "@/lib/medauth";

export const Route = createFileRoute("/pro-reports")({
  head: () => ({
    meta: [
      { title: "Professional Reports — MedAuth" },
      {
        name: "description",
        content:
          "Generate and export a verification summary report for a chosen date range, ready for clinical record-keeping.",
      },
      { property: "og:title", content: "Professional Reports — MedAuth" },
      {
        property: "og:description",
        content: "Verification summary reports for healthcare professionals.",
      },
    ],
  }),
  component: ProReportsPage,
});

function ProReportsPage() {
  const [from, setFrom] = useState("2026-07-01");
  const [to, setTo] = useState("2026-08-04");
  const [generated, setGenerated] = useState(false);

  const authentic = PATIENT_CHECKS.filter((p) => p.status === "authentic").length;
  const flagged = PATIENT_CHECKS.length - authentic;

  return (
    <AppShell
      title="Professional reports"
      subtitle={`Verification summaries for ${HCP.name} · ${HCP.facility}`}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Report settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="from">From</Label>
                <Input id="from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="to">To</Label>
                <Input id="to" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
              </div>
            </div>

            <div className="rounded-xl border border-dashed border-border bg-muted/40 p-4">
              <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                <FileText className="size-4 text-primary" /> Verification summary report
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                PDF placeholder — {authentic} authentic, {flagged} flagged verification
                {flagged === 1 ? "" : "s"} between {from} and {to}.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setGenerated(true)}>
                <FileText className="size-4" /> Download PDF report
              </Button>
              <Button variant="outline" onClick={() => setGenerated(true)}>
                <Download className="size-4" /> Export CSV
              </Button>
            </div>

            {generated ? (
              <p className="text-xs text-muted-foreground">
                Report queued — in this prototype the file is simulated, not generated.
              </p>
            ) : null}
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Included verifications</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Case ref</TableHead>
                  <TableHead>Medication</TableHead>
                  <TableHead>Batch</TableHead>
                  <TableHead>Result</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PATIENT_CHECKS.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {p.checkedAt}
                    </TableCell>
                    <TableCell className="font-mono text-xs">{p.caseRef}</TableCell>
                    <TableCell className="font-medium">{p.medication}</TableCell>
                    <TableCell className="font-mono text-xs">{p.batch}</TableCell>
                    <TableCell>
                      <StatusBadge tone={VERDICT_META[p.status].tone}>
                        {VERDICT_META[p.status].label}
                      </StatusBadge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
