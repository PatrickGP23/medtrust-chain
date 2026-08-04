import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Activity, Boxes, Link2, RefreshCw, Server } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
  API_GATEWAY,
  AUDIT_LOG,
  BLOCKCHAIN_STATUS,
  OFFLINE_QUEUE,
  SYSTEM_HEALTH,
} from "@/lib/medauth";

export const Route = createFileRoute("/integrations")({
  head: () => ({
    meta: [
      { title: "System Integrations — MedAuth" },
      {
        name: "description",
        content:
          "Monitor the MedAuth blockchain connection, API gateway health, offline sync queue and recent system events.",
      },
      { property: "og:title", content: "System Integrations — MedAuth" },
      {
        property: "og:description",
        content: "Blockchain, API gateway and offline sync monitoring for MedAuth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IntegrationsPage,
});

function IntegrationsPage() {
  const [pending, setPending] = useState(OFFLINE_QUEUE.pending);
  const [lastSync, setLastSync] = useState(OFFLINE_QUEUE.lastSync);
  const [syncing, setSyncing] = useState(false);

  function forceSync() {
    setSyncing(true);
    setTimeout(() => {
      setPending(0);
      setLastSync(new Date().toISOString().slice(0, 16).replace("T", " "));
      setSyncing(false);
      toast.success("Offline queue flushed to the ledger.");
    }, 900);
  }

  return (
    <AppShell
      title="System integration monitoring"
      subtitle="Ledger, gateway and sync health across the MedAuth platform."
      actions={
        <Button onClick={forceSync} disabled={syncing}>
          <RefreshCw className={syncing ? "size-4 animate-spin" : "size-4"} /> Force sync
        </Button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SYSTEM_HEALTH.map((h) => (
          <Card key={h.label} className="rounded-2xl shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-muted-foreground">{h.label}</p>
                <StatusBadge tone={h.state === "Operational" ? "success" : "danger"}>
                  {h.state}
                </StatusBadge>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{h.detail}</p>
            </CardContent>
          </Card>
        ))}
        <Card className="rounded-2xl shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <p className="text-sm font-medium text-muted-foreground">Offline sync queue</p>
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Boxes className="size-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{pending}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {pending === 0 ? "Queue empty" : `Oldest item ${OFFLINE_QUEUE.oldest}`} · last sync{" "}
              {lastSync}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Link2 className="size-4 text-primary" /> Blockchain connection
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <Row label="Network" value={BLOCKCHAIN_STATUS.network} />
            <Row label="Last sync" value={BLOCKCHAIN_STATUS.lastSync} />
            <Row label="Block height" value={BLOCKCHAIN_STATUS.blockHeight} />
            <Row label="Connected peers" value={String(BLOCKCHAIN_STATUS.peers)} />
            <Row label="Write latency" value={BLOCKCHAIN_STATUS.latency} />
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Server className="size-4 text-primary" /> API gateway
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <Row label="Region" value={API_GATEWAY.region} />
            <Row label="Requests (24 h)" value={API_GATEWAY.requests24h} />
            <Row label="Error rate" value={API_GATEWAY.errorRate} />
            <Row label="p95 latency" value={API_GATEWAY.p95} />
            <Row label="Status" value="Operational" />
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6 rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Activity className="size-4 text-primary" /> Recent system events
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>IP address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {AUDIT_LOG.slice(0, 5).map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {e.timestamp}
                  </TableCell>
                  <TableCell>{e.user}</TableCell>
                  <TableCell className="font-medium">{e.action}</TableCell>
                  <TableCell className="font-mono text-xs">{e.ip}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-2 last:border-0 last:pb-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
