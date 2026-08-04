import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Undo2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HCP, RECALL_ALERTS } from "@/lib/medauth";

export const Route = createFileRoute("/recalls")({
  head: () => ({
    meta: [
      { title: "Batch Recall Alerts — MedAuth" },
      {
        name: "description",
        content:
          "Recalled medication batches with manufacturer, recall reason, date and affected regions, filtered for your clinical specialty.",
      },
      { property: "og:title", content: "Batch Recall Alerts — MedAuth" },
      {
        property: "og:description",
        content: "Review recalled batches relevant to your specialty and mark them as reviewed.",
      },
    ],
  }),
  component: RecallsPage,
});

function RecallsPage() {
  const [reviewed, setReviewed] = useState<string[]>([]);
  const [onlyMine, setOnlyMine] = useState(true);

  const rows = onlyMine
    ? RECALL_ALERTS.filter((r) => r.specialty === HCP.specialty || r.regions === "National")
    : RECALL_ALERTS;

  return (
    <AppShell
      title="Batch recall alerts"
      subtitle={`Recalled batches relevant to ${HCP.specialty} at ${HCP.facility}.`}
      actions={
        <Button variant="outline" size="sm" onClick={() => setOnlyMine((v) => !v)}>
          {onlyMine ? "Show all specialties" : `Only ${HCP.specialty}`}
        </Button>
      }
    >
      <div className="space-y-4">
        {rows.map((r) => {
          const done = reviewed.includes(r.id);
          return (
            <Card key={r.id} className="rounded-2xl shadow-card">
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
                <div>
                  <CardTitle className="text-base">{r.medication}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">{r.manufacturer}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge tone={r.specialty === HCP.specialty ? "danger" : "warning"}>
                    {r.specialty}
                  </StatusBadge>
                  {done ? (
                    <StatusBadge tone="success">
                      <CheckCircle2 className="size-3" /> Reviewed
                    </StatusBadge>
                  ) : null}
                </div>
              </CardHeader>
              <CardContent>
                <dl className="grid gap-4 sm:grid-cols-3">
                  {[
                    ["Recall reason", r.reason],
                    ["Recall date", r.date],
                    ["Affected regions", r.regions],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">
                        {k}
                      </dt>
                      <dd className="text-sm font-medium text-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 flex justify-end">
                  <Button
                    variant={done ? "outline" : "default"}
                    size="sm"
                    disabled={done}
                    onClick={() => setReviewed((prev) => [...prev, r.id])}
                  >
                    <Undo2 className="size-4" />
                    {done ? "Marked as reviewed" : "Mark as reviewed"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
