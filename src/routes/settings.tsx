import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, Globe, Moon, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — MedAuth" },
      {
        name: "description",
        content:
          "Manage MedAuth notification preferences, language, appearance and security options.",
      },
      { property: "og:title", content: "Settings — MedAuth" },
      { property: "og:description", content: "Notification, language and security preferences." },
    ],
  }),
  component: SettingsPage,
});

const TOGGLES = [
  { id: "counterfeit", icon: Bell, label: "Counterfeit alert notifications", help: "Push alerts for confirmed counterfeits in your region." },
  { id: "flags", icon: ShieldCheck, label: "Flag status updates", help: "Notify me when a flag I submitted changes status." },
  { id: "sync", icon: Globe, label: "Sync confirmations", help: "Confirm when offline verifications reach the ledger." },
  { id: "digest", icon: Moon, label: "Quiet hours (10pm – 6am)", help: "Hold non-urgent notifications overnight." },
];

function SettingsPage() {
  const [state, setState] = useState<Record<string, boolean>>({
    counterfeit: true,
    flags: true,
    sync: false,
    digest: true,
  });

  return (
    <AppShell title="Settings" subtitle="Preferences for your MedAuth account">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Choose what reaches you and when.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {TOGGLES.map((t) => (
              <div key={t.id} className="flex items-start justify-between gap-4 rounded-lg border border-border p-3">
                <div className="flex items-start gap-3">
                  <t.icon className="mt-0.5 size-4 text-muted-foreground" />
                  <div>
                    <Label htmlFor={t.id} className="font-medium">
                      {t.label}
                    </Label>
                    <p className="mt-1 text-sm text-muted-foreground">{t.help}</p>
                  </div>
                </div>
                <Switch
                  id={t.id}
                  checked={state[t.id] ?? false}
                  onCheckedChange={(v) => {
                    setState((s) => ({ ...s, [t.id]: v }));
                    toast.success("Preference saved.");
                  }}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account & privacy</CardTitle>
            <CardDescription>Shortcuts to related screens.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/profile">Profile and password</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/privacy">Privacy and data controls</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/notifications">Notification centre</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
