import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, ShieldCheck, Trash2, KeyRound } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PROFILE_BY_ROLE } from "@/lib/medauth";
import { useRole } from "@/lib/use-role";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile — MedAuth" },
      {
        name: "description",
        content:
          "View your MedAuth account details, change your password or request account deletion.",
      },
      { property: "og:title", content: "My Profile — MedAuth" },
      {
        property: "og:description",
        content: "Account details, password management and deletion requests.",
      },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { role, roleId } = useRole();
  const profile = PROFILE_BY_ROLE[roleId];
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [deletionRequested, setDeletionRequested] = useState(false);

  function changePassword(e: React.FormEvent) {
    e.preventDefault();
    if (!current || !next) {
      toast.error("Enter your current and new password.");
      return;
    }
    if (next !== confirm) {
      toast.error("New passwords do not match.");
      return;
    }
    setCurrent("");
    setNext("");
    setConfirm("");
    toast.success("Password updated successfully.");
  }

  return (
    <AppShell title="My profile" subtitle="Account details and security">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Account details</CardTitle>
            <CardDescription>Managed by your organisation administrator.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                {profile.name
                  .split(" ")
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <div>
                <p className="text-base font-semibold text-foreground">{profile.name}</p>
                <Badge variant="secondary" className="mt-1">
                  {role.label}
                </Badge>
              </div>
            </div>

            <dl className="space-y-3 text-sm">
              <Row icon={Mail} label="Email" value={profile.email} />
              <Row icon={ShieldCheck} label="Organisation" value={role.org} />
              <Row icon={MapPin} label="Region" value={profile.region} />
            </dl>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <KeyRound className="size-4" /> Change password
              </CardTitle>
              <CardDescription>Use at least 12 characters with a mix of types.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={changePassword}>
                <div className="space-y-2">
                  <Label htmlFor="current">Current password</Label>
                  <Input
                    id="current"
                    type="password"
                    value={current}
                    onChange={(e) => setCurrent(e.target.value)}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="next">New password</Label>
                    <Input
                      id="next"
                      type="password"
                      value={next}
                      onChange={(e) => setNext(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm">Confirm new password</Label>
                    <Input
                      id="confirm"
                      type="password"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                    />
                  </div>
                </div>
                <Button type="submit">Update password</Button>
              </form>
            </CardContent>
          </Card>

          <Card className="border-destructive/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <Trash2 className="size-4" /> Account deletion
              </CardTitle>
              <CardDescription>
                Removes your profile and personal scan history. Ledger records stay anonymised for
                regulatory compliance.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {deletionRequested ? (
                <p className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                  Deletion request DEL-4471 submitted. An administrator will confirm within 30 days.
                </p>
              ) : (
                <Button variant="destructive" onClick={() => setDeletionRequested(true)}>
                  Request account deletion
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-border p-3">
      <Icon className="mt-0.5 size-4 text-muted-foreground" />
      <div>
        <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
        <dd className="font-medium text-foreground">{value}</dd>
      </div>
    </div>
  );
}
