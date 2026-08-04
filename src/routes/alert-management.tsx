import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BellRing, Megaphone } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge, toneForState } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { PUBLIC_ALERTS, REGIONS, type PublicAlert } from "@/lib/medauth";

export const Route = createFileRoute("/alert-management")({
  head: () => ({
    meta: [
      { title: "Alert Management — MedAuth" },
      {
        name: "description",
        content:
          "Issue public counterfeit alerts by medication and region, set severity and expiry, and deactivate alerts once resolved.",
      },
      { property: "og:title", content: "Alert Management — MedAuth" },
      {
        property: "og:description",
        content: "Issue and retire public counterfeit medication alerts.",
      },
    ],
  }),
  component: AlertManagementPage,
});

function AlertManagementPage() {
  const [alerts, setAlerts] = useState<PublicAlert[]>(PUBLIC_ALERTS);
  const [medication, setMedication] = useState("");
  const [region, setRegion] = useState("Queensland");
  const [severity, setSeverity] = useState<"Low" | "Medium" | "High">("High");
  const [message, setMessage] = useState("");
  const [expires, setExpires] = useState("");

  function issue(e: React.FormEvent) {
    e.preventDefault();
    if (!medication.trim() || !message.trim()) {
      toast.error("Medication and alert message are required.");
      return;
    }
    const id = `PA-${9013 + alerts.length}`;
    setAlerts((prev) => [
      {
        id,
        medication: medication.trim(),
        region,
        severity,
        message: message.trim(),
        issued: new Date().toISOString().slice(0, 10),
        expires: expires || "—",
        active: true,
      },
      ...prev,
    ]);
    toast.success(`Alert ${id} issued to ${region}.`);
    setMedication("");
    setMessage("");
    setExpires("");
  }

  return (
    <AppShell
      title="Alert management"
      subtitle="Public safety alerts issued by the National Medicines Authority."
    >
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Megaphone className="size-4 text-primary" /> Issue new alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={issue}>
              <div className="space-y-2">
                <Label htmlFor="med">Medication</Label>
                <Input
                  id="med"
                  value={medication}
                  onChange={(e) => setMedication(e.target.value)}
                  placeholder="e.g. Atorvastatin 20 mg"
                />
              </div>
              <div className="space-y-2">
                <Label>Region</Label>
                <Select value={region} onValueChange={setRegion}>
                  <SelectTrigger>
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
              <div className="space-y-2">
                <Label>Severity</Label>
                <Select value={severity} onValueChange={(v) => setSeverity(v as typeof severity)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["Low", "Medium", "High"].map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="msg">Alert message</Label>
                <Textarea
                  id="msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Guidance for pharmacies, clinicians and the public…"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="exp">Expiry date</Label>
                <Input
                  id="exp"
                  type="date"
                  value={expires}
                  onChange={(e) => setExpires(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full">
                Issue alert
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BellRing className="size-4 text-primary" /> Alerts (
              {alerts.filter((a) => a.active).length} active)
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Alert</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Issued</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alerts.map((a) => (
                  <TableRow key={a.id} className={a.active ? "" : "opacity-60"}>
                    <TableCell className="max-w-[280px]">
                      <p className="font-medium">{a.medication}</p>
                      <p className="text-xs text-muted-foreground">{a.message}</p>
                    </TableCell>
                    <TableCell className="text-sm">{a.region}</TableCell>
                    <TableCell>
                      <StatusBadge tone={toneForState(a.severity)}>{a.severity}</StatusBadge>
                    </TableCell>
                    <TableCell className="text-sm">{a.issued}</TableCell>
                    <TableCell className="text-sm">{a.expires}</TableCell>
                    <TableCell className="text-right">
                      {a.active ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setAlerts((prev) =>
                              prev.map((x) => (x.id === a.id ? { ...x, active: false } : x)),
                            );
                            toast.success(`Alert ${a.id} deactivated.`);
                          }}
                        >
                          Deactivate
                        </Button>
                      ) : (
                        <StatusBadge>Inactive</StatusBadge>
                      )}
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
