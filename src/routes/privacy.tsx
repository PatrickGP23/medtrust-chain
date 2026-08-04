import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, History, BellRing, Trash2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { LocationPrecisionNote } from "@/components/location-precision-note";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Settings — MedAuth" },
      {
        name: "description",
        content:
          "Control location sharing, scan history storage, regional counterfeit alerts and data deletion for your MedAuth account.",
      },
      { property: "og:title", content: "Privacy Settings — MedAuth" },
      {
        property: "og:description",
        content: "You decide what MedAuth stores and shares about your scans.",
      },
    ],
  }),
  component: PrivacyPage,
});

type Setting = { id: string; icon: LucideIcon; label: string; help: string; initial: boolean };

const SETTINGS: Setting[] = [
  {
    id: "location",
    icon: MapPin,
    label: "Share my location with scans",
    help: "Used for regulatory reporting only — your precise location is never stored.",
    initial: false,
  },
  {
    id: "history",
    icon: History,
    label: "Allow scan history storage",
    help: "Keeps your verification log available across devices. Turn off to verify anonymously.",
    initial: true,
  },
  {
    id: "alerts",
    icon: BellRing,
    label: "Receive counterfeit alerts in my region",
    help: "Get notified when a counterfeit or recall is confirmed near you.",
    initial: true,
  },
];

function PrivacyPage() {
  const [values, setValues] = useState<Record<string, boolean>>(
    Object.fromEntries(SETTINGS.map((s) => [s.id, s.initial])),
  );
  const [requested, setRequested] = useState(false);

  return (
    <AppShell title="Privacy settings" subtitle="You control what MedAuth stores and shares.">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Data preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {SETTINGS.map((s) => (
              <div
                key={s.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-border p-4"
              >
                <div className="flex gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <s.icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.help}</p>
                    {s.id === "location" ? <LocationPrecisionNote className="mt-2" /> : null}
                  </div>
                </div>
                <Switch
                  checked={values[s.id] ?? false}
                  onCheckedChange={(v) => setValues((prev) => ({ ...prev, [s.id]: v }))}
                  aria-label={s.label}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-destructive/25 shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Delete my data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>
              Request permanent deletion of your account, scan history and any flags you have
              raised. Confirmed counterfeit reports stay with the regulator in anonymised form.
            </p>
            <Button
              variant="destructive"
              onClick={() => setRequested(true)}
              disabled={requested}
            >
              <Trash2 className="size-4" />
              {requested ? "Deletion request submitted" : "Request data deletion"}
            </Button>
            {requested ? (
              <p className="rounded-xl border border-border bg-muted p-3 text-xs">
                We will email you within 30 days once your data has been removed.
              </p>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
