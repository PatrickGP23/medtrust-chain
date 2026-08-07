import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Circle, FileSearch, Megaphone, Send } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDemoReport } from "@/lib/use-demo-report";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Your Report — MedAuth" },
      {
        name: "description",
        content:
          "Follow your suspicious medication report from submission through regulator review to a public alert being issued.",
      },
      { property: "og:title", content: "Track Your Report — MedAuth" },
      {
        property: "og:description",
        content: "See exactly where your medication report sits in the regulator's process.",
      },
    ],
  }),
  component: TrackPage,
});

function TrackPage() {
  const report = useDemoReport();

  if (!report) {
    return (
      <AppShell title="Track report" subtitle="Follow the progress of a report you submitted.">
        <Card className="rounded-2xl shadow-card">
          <CardContent className="space-y-4 py-10 text-center">
            <FileSearch className="mx-auto size-10 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              You have no reports in progress yet.
            </p>
            <Button asChild className="w-full sm:w-auto">
              <Link to="/report">Report suspicious medication</Link>
            </Button>
          </CardContent>
        </Card>
      </AppShell>
    );
  }

  const steps = [
    {
      label: "Submitted",
      icon: Send,
      timestamp: report.submittedAt,
      detail: "Report received by the National Medicines Authority.",
    },
    {
      label: "Under Review",
      icon: FileSearch,
      timestamp: report.reviewedAt,
      detail: "A case officer is investigating the batch against the ledger.",
    },
    {
      label: "Alert Issued",
      icon: Megaphone,
      timestamp: report.alertIssuedAt,
      detail: report.alertRegion
        ? `Public alert issued for ${report.alertRegion} region.`
        : "A public alert is issued if counterfeit risk is confirmed.",
    },
  ];

  const currentIndex = report.alertIssuedAt ? 2 : report.reviewedAt ? 1 : 0;
  const currentLabel = steps[currentIndex]!.label;

  return (
    <AppShell title="Track report" subtitle="Live status of your suspicious medication report.">
      <div className="space-y-4">
        <Card className="rounded-2xl shadow-card">
          <CardContent className="space-y-3 py-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xl font-semibold tracking-tight text-foreground">
                {report.reference}
              </p>
              <StatusBadge tone={report.alertIssuedAt ? "success" : "warning"}>
                {currentLabel}
              </StatusBadge>
            </div>
            <p className="text-sm text-muted-foreground">
              {report.medication} · batch {report.batch} · {report.severity} severity
            </p>
            <p className="text-sm text-muted-foreground">{report.location}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Report status</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="relative space-y-6 border-l-2 border-border pl-6">
              {steps.map((s, idx) => {
                const done = !!s.timestamp;
                const active = idx === currentIndex;
                return (
                  <li key={s.label} className="relative">
                    <span
                      className={cn(
                        "absolute -left-[35px] flex size-6 items-center justify-center rounded-full border-2 bg-card",
                        done
                          ? "border-accent text-accent"
                          : "border-border text-muted-foreground",
                      )}
                    >
                      {done ? (
                        <CheckCircle2 className="size-4" />
                      ) : (
                        <Circle className="size-3" />
                      )}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <p
                        className={cn(
                          "text-[15px] font-semibold",
                          done ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {s.label}
                      </p>
                      {active ? <StatusBadge tone="info">Current</StatusBadge> : null}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{s.detail}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {s.timestamp ?? "Pending"}
                    </p>
                  </li>
                );
              })}
            </ol>
          </CardContent>
        </Card>

        <Button asChild variant="outline" size="lg" className="w-full">
          <Link to="/dashboard">Return to dashboard</Link>
        </Button>
      </div>
    </AppShell>
  );
}
