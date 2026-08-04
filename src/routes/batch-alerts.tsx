import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert, MapPin, UserRound, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { FLAGGED_BATCH_ALERTS } from "@/lib/medauth";

export const Route = createFileRoute("/batch-alerts")({
  head: () => ({
    meta: [
      { title: "Flagged Batch Alerts — MedAuth" },
      {
        name: "description",
        content:
          "Review batches of your products flagged by pharmacists, clinicians and regulators, and respond to the authority.",
      },
      { property: "og:title", content: "Flagged Batch Alerts — MedAuth" },
      {
        property: "og:description",
        content: "Flagged batches with reporter details and regulatory response workflow.",
      },
    ],
  }),
  component: BatchAlertsPage,
});

function BatchAlertsPage() {
  const [responded, setResponded] = useState<Record<string, string>>({});

  return (
    <AppShell
      title="Flagged batch alerts"
      subtitle="Notifications raised against batches manufactured by your company."
    >
      <div className="space-y-5">
        {FLAGGED_BATCH_ALERTS.map((a) => (
          <Card key={a.id} className="rounded-2xl shadow-card">
            <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <ShieldAlert className="size-4 text-destructive" />
                  {a.product} · {a.batch}
                </CardTitle>
                <p className="mt-1 text-xs text-muted-foreground">
                  Alert {a.id} · raised {a.date}
                </p>
              </div>
              <StatusBadge
                tone={a.severity === "High" ? "danger" : a.severity === "Medium" ? "warning" : "neutral"}
              >
                {a.severity} severity
              </StatusBadge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <UserRound className="size-4 shrink-0" />
                  {a.flaggedBy} · {a.role}
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 shrink-0" />
                  {a.location}
                </p>
              </div>

              <p className="rounded-xl border border-border bg-muted/50 p-3 text-sm text-foreground">
                {a.description}
              </p>

              {responded[a.id] ? (
                <div className="rounded-xl border border-accent/20 bg-accent-soft p-3">
                  <p className="flex items-center gap-2 text-sm font-semibold text-accent">
                    <CheckCircle2 className="size-4" /> Response submitted to the regulatory authority
                  </p>
                  <p className="mt-1 text-sm text-foreground">{responded[a.id]}</p>
                </div>
              ) : (
                <form
                  className="space-y-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const value = String(
                      new FormData(e.currentTarget).get("response") ?? "",
                    ).trim();
                    if (!value) return;
                    setResponded((r) => ({ ...r, [a.id]: value }));
                    toast.success("Response submitted", {
                      description: `Alert ${a.id} response sent to the National Medicines Authority.`,
                    });
                  }}
                >
                  <Label htmlFor={`resp-${a.id}`}>Submit response to regulatory authority</Label>
                  <Textarea
                    id={`resp-${a.id}`}
                    name="response"
                    rows={3}
                    placeholder="Investigation findings, corrective action and timelines…"
                  />
                  <div className="flex justify-end">
                    <Button type="submit" size="sm">
                      Submit response
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
