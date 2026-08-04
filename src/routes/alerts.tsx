import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BellRing, MapPin } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { PHARMACY, REGIONAL_ALERTS } from "@/lib/medauth";

export const Route = createFileRoute("/alerts")({
  head: () => ({
    meta: [
      { title: "Regional Counterfeit Alerts — MedAuth" },
      {
        name: "description",
        content:
          "Live map and list of counterfeit medication alerts flagged in your region, with alert level, medication and date.",
      },
      { property: "og:title", content: "Regional Counterfeit Alerts — MedAuth" },
      {
        property: "og:description",
        content: "Track flagged medications reported near your pharmacy.",
      },
    ],
  }),
  component: AlertsPage,
});

const LEVEL_TONE = { High: "danger", Medium: "warning", Low: "neutral" } as const;

function AlertsPage() {
  const [subscribed, setSubscribed] = useState(true);

  return (
    <AppShell
      title="Regional alerts"
      subtitle={`Counterfeit activity reported near ${PHARMACY.pharmacy}.`}
      actions={
        <label className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground">
          <BellRing className="size-3.5" />
          <Label htmlFor="subscribe" className="text-xs font-medium">
            Subscribe to alerts
          </Label>
          <Switch id="subscribe" checked={subscribed} onCheckedChange={setSubscribed} />
        </label>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Flagged medications map</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative h-80 overflow-hidden rounded-xl border border-dashed border-border bg-[linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] bg-[length:40px_40px] bg-muted/40">
              {[
                { top: "22%", left: "30%", level: "High" as const },
                { top: "58%", left: "62%", level: "Medium" as const },
                { top: "72%", left: "24%", level: "Low" as const },
              ].map((pin) => (
                <span
                  key={pin.top + pin.left}
                  className="absolute -translate-x-1/2 -translate-y-full"
                  style={{ top: pin.top, left: pin.left }}
                >
                  <MapPin
                    className={
                      pin.level === "High"
                        ? "size-7 text-destructive"
                        : pin.level === "Medium"
                          ? "size-7 text-warning-foreground"
                          : "size-7 text-muted-foreground"
                    }
                  />
                </span>
              ))}
              <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
                Map preview — Greater Brisbane region
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Active alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {REGIONAL_ALERTS.map((a) => (
              <div key={a.id} className="rounded-xl border border-border p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{a.product}</p>
                    <p className="text-xs text-muted-foreground">
                      {a.region} · {a.date}
                    </p>
                  </div>
                  <StatusBadge tone={LEVEL_TONE[a.level]}>{a.level}</StatusBadge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{a.detail}</p>
              </div>
            ))}
            {!subscribed ? (
              <p className="text-xs text-muted-foreground">
                Alert notifications are off — you can still browse alerts here.
              </p>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
