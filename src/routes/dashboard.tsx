import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  ShieldAlert,
  PackageCheck,
  Truck,
  Boxes,
  Users,
  ScanLine,
  TrendingUp,
  Flag,
  BellRing,
  History,
  Activity,
  ScrollText,
  ShieldQuestion,
  type LucideIcon,
  AlertTriangle,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/app-shell";
import { StatusBadge, toneForState } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRole } from "@/lib/use-role";
import {
  ADMIN,
  ADMIN_USERS,
  ROLE_USER_COUNTS,
  SYSTEM_ALERTS,
  SYSTEM_HEALTH,
  OFFLINE_QUEUE,
  COMPANY,
  FLAGGED_BATCH_ALERTS,
  REGULATOR,
  INCIDENTS,

  CONSUMER,

  CONSUMER_SCANS,
  HCP,
  PATIENT_CHECKS,
  RECALL_ALERTS,
  PHARMACY,
  PHARMACY_SCANS,
  REGIONAL_ALERTS,
  REPORTS,
  SCANS,
  SCAN_TREND,
  VERDICT_META,
  type RoleId,
} from "@/lib/medauth";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — MedAuth | WISSEN Group" },
      {
        name: "description",
        content:
          "Role-based MedAuth dashboard showing verification volume, counterfeit alerts and supply-chain status at a glance.",
      },
      { property: "og:title", content: "Dashboard — MedAuth" },
      {
        property: "og:description",
        content: "Verification volume, counterfeit alerts and supply-chain status at a glance.",
      },
    ],
  }),
  component: DashboardPage,
});

function ConsumerDashboard() {
  const authentic = CONSUMER_SCANS.filter((s) => s.status === "authentic").length;
  const flagged = CONSUMER_SCANS.filter(
    (s) => s.status === "counterfeit" || s.status === "recalled",
  ).length;

  return (
    <AppShell
      title={`Welcome back, ${CONSUMER.name.split(" ")[0]}`}
      subtitle="Check any pack before you take it — it only takes a few seconds."
    >
      <Card className="rounded-2xl border-primary/20 bg-primary-soft shadow-card">
        <CardContent className="flex flex-wrap items-center justify-between gap-5 py-7">
          <div>
            <p className="text-lg font-semibold text-foreground">
              Ready to check a medication?
            </p>
            <p className="text-sm text-muted-foreground">
              Scan the barcode on the carton or key in the serial.
            </p>
          </div>
          <Button asChild size="lg" className="h-14 px-8 text-base">
            <Link to="/verify">
              <ScanLine className="size-5" /> Scan Medication
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 px-8 text-base">
            <Link to="/report">
              <AlertTriangle className="size-5" /> Report Suspicious Medication
            </Link>
          </Button>
        </CardContent>
      </Card>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total scans", value: CONSUMER_SCANS.length, icon: ScanLine },
          { label: "Authentic", value: authentic, icon: ShieldCheck },
          { label: "Flagged", value: flagged, icon: ShieldAlert },
        ].map((s) => (
          <Card key={s.label} className="rounded-2xl shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <s.icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                {s.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6 rounded-2xl shadow-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Recent verifications</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link to="/history">View all</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {CONSUMER_SCANS.slice(0, 5).map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-border p-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{s.product}</p>
                <p className="truncate text-xs text-muted-foreground">{s.date}</p>
              </div>
              <StatusBadge tone={VERDICT_META[s.status].tone}>
                {VERDICT_META[s.status].label}
              </StatusBadge>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}

function PharmacistDashboard() {
  const stats = [
    { label: "Today's scans", value: PHARMACY.todayScans, icon: ScanLine, hint: "Across the dispensary" },
    { label: "Flags submitted", value: PHARMACY.flagsSubmitted, icon: Flag, hint: "This month" },
    { label: "Regional alerts", value: PHARMACY.regionalAlerts, icon: BellRing, hint: "Active near you" },
  ];
  const actions = [
    { label: "Scan Medication", to: "/verify", icon: ScanLine },
    { label: "View Alerts", to: "/alerts", icon: BellRing },
    { label: "Report Suspicious Medication", to: "/report", icon: AlertTriangle },
    { label: "Submit Flag", to: "/flag", icon: Flag },
    { label: "Scan History", to: "/history", icon: History },
  ] as const;

  return (
    <AppShell
      title={`Welcome back, ${PHARMACY.name.split(" ")[0]}`}
      subtitle={PHARMACY.pharmacy}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="rounded-2xl shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <s.icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((a) => (
          <Button key={a.label} asChild size="lg" variant={a.to === "/verify" ? "default" : "outline"} className="h-14 justify-start text-base">
            <Link to={a.to}>
              <a.icon className="size-5" /> {a.label}
            </Link>
          </Button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card className="rounded-2xl shadow-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent dispensary scans</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link to="/history">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {PHARMACY_SCANS.slice(0, 5).map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-3 rounded-xl border border-border p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{s.product}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {s.batch} · {s.date}
                  </p>
                </div>
                <StatusBadge tone={VERDICT_META[s.status].tone}>
                  {VERDICT_META[s.status].label}
                </StatusBadge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Counterfeit alerts in your region</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link to="/alerts">Open</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {REGIONAL_ALERTS.map((a) => (
              <div key={a.id} className="rounded-xl border border-border p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-foreground">{a.product}</p>
                  <StatusBadge tone={a.level === "High" ? "danger" : a.level === "Medium" ? "warning" : "neutral"}>
                    {a.level}
                  </StatusBadge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {a.region} · {a.date}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function HcpDashboard() {
  const stats = [
    { label: "Packs verified today", value: HCP.verifiedToday, icon: ScanLine, hint: "At the point of care" },
    { label: "Patients checked", value: HCP.patientsChecked, icon: Users, hint: "This shift" },
    { label: "Recalls to review", value: HCP.openRecalls, icon: ShieldAlert, hint: `Relevant to ${HCP.specialty}` },
  ];

  return (
    <AppShell title={`Welcome back, ${HCP.name}`} subtitle={`${HCP.facility} · ${HCP.ward}`}>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="rounded-2xl shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <s.icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Button asChild size="lg" className="h-14 justify-start text-base">
          <Link to="/verify">
            <ScanLine className="size-5" /> Quick scan
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-14 justify-start text-base">
          <Link to="/flag">
            <Flag className="size-5" /> Quick flag
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-14 justify-start text-base">
          <Link to="/report">
            <AlertTriangle className="size-5" /> Report suspicious medication
          </Link>
        </Button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <Card className="rounded-2xl shadow-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Patient medication verification</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link to="/history">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {PATIENT_CHECKS.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {p.patient} · {p.medication}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {p.caseRef} · {p.batch} · {p.checkedAt}
                  </p>
                </div>
                <StatusBadge tone={VERDICT_META[p.status].tone}>
                  {VERDICT_META[p.status].label}
                </StatusBadge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recalls for {HCP.specialty}</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link to="/recalls">Open</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {RECALL_ALERTS.slice(0, 3).map((r) => (
              <div key={r.id} className="rounded-xl border border-border p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-foreground">{r.medication}</p>
                  <StatusBadge tone={r.specialty === HCP.specialty ? "danger" : "warning"}>
                    {r.specialty === HCP.specialty ? "Your specialty" : r.specialty}
                  </StatusBadge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {r.reason} · {r.date}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

type Stat = { label: string; value: string; hint: string; icon: LucideIcon };

const STATS: Record<RoleId, Stat[]> = {
  manufacturer: [
    { label: "Batches released", value: "128", hint: "+6 this month", icon: PackageCheck },
    { label: "Serials minted", value: "1.24M", hint: "Ledger writes confirmed", icon: ShieldCheck },
    { label: "Open recalls", value: "1", hint: "MET-2309-C", icon: ShieldAlert },
    { label: "Scans on our packs", value: "9,412", hint: "Last 30 days", icon: ScanLine },
  ],
  distributor: [
    { label: "Active shipments", value: "14", hint: "2 held for review", icon: Truck },
    { label: "Units in transit", value: "38,400", hint: "Across 9 routes", icon: Boxes },
    { label: "Receipt verifications", value: "1,806", hint: "100% ledger-matched", icon: ShieldCheck },
    { label: "Exceptions", value: "3", hint: "Awaiting resolution", icon: ShieldAlert },
  ],
  pharmacy: [
    { label: "Packs verified today", value: "86", hint: "3 flagged", icon: ScanLine },
    { label: "Stock on hand", value: "805", hint: "4 product lines", icon: Boxes },
    { label: "Quarantined items", value: "125", hint: "Recalled or expired", icon: ShieldAlert },
    { label: "Clean dispense rate", value: "96.5%", hint: "Rolling 30 days", icon: ShieldCheck },
  ],
  hcp: [
    { label: "Packs verified today", value: "34", hint: "At the point of care", icon: ScanLine },
    { label: "Patients checked", value: "21", hint: "This shift", icon: Users },
    { label: "Recalls to review", value: "3", hint: "Relevant to Cardiology", icon: ShieldAlert },
    { label: "Clean verification rate", value: "94.1%", hint: "Rolling 30 days", icon: ShieldCheck },
  ],
  consumer: [
    { label: "My scans", value: "12", hint: "Since joining", icon: ScanLine },
    { label: "Authentic", value: "10", hint: "Safe to use", icon: ShieldCheck },
    { label: "Flagged", value: "2", hint: "Reported to regulator", icon: ShieldAlert },
    { label: "Reports resolved", value: "1", hint: "Case CR-4430", icon: TrendingUp },
  ],
  regulator: [
    { label: "Open cases", value: "9", hint: "2 critical", icon: ShieldAlert },
    { label: "Counterfeit rate", value: "0.61%", hint: "-0.08 vs last month", icon: TrendingUp },
    { label: "Active recalls", value: "3", hint: "Nationwide", icon: PackageCheck },
    { label: "Verified scans", value: "3.1M", hint: "All participants", icon: ShieldCheck },
  ],
  admin: [
    { label: "Active users", value: "482", hint: "6 pending approval", icon: Users },
    { label: "Connected orgs", value: "37", hint: "Across 4 tiers", icon: PackageCheck },
    { label: "Ledger uptime", value: "99.98%", hint: "Last 90 days", icon: ShieldCheck },
    { label: "Failed scans", value: "42", hint: "Device or network", icon: ShieldAlert },
  ],
};

function PharmaDashboard() {
  const stats = [
    { label: "Products registered", value: COMPANY.productsRegistered, icon: PackageCheck, hint: "On the ledger" },
    { label: "Active batches", value: COMPANY.activeBatches, icon: Boxes, hint: "In circulation" },
    { label: "Flagged batches", value: COMPANY.flaggedBatches, icon: ShieldAlert, hint: "Needs response" },
    { label: "Supply chain events today", value: COMPANY.eventsToday, icon: Truck, hint: "Ledger writes" },
  ];

  return (
    <AppShell
      title={COMPANY.name}
      subtitle={COMPANY.tagline}
      actions={
        <Button asChild>
          <Link to="/batches">
            <PackageCheck className="size-4" /> Register batch
          </Link>
        </Button>
      }
    >
      <Card className="rounded-2xl shadow-card">
        <CardContent className="flex flex-wrap items-center gap-4 py-6">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <ShieldCheck className="size-8" />
          </span>
          <div>
            <p className="text-lg font-semibold text-foreground">{COMPANY.name}</p>
            <p className="text-sm text-muted-foreground">
              Company representative · {COMPANY.rep}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="rounded-2xl shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <s.icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6 rounded-2xl border-destructive/20 shadow-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldAlert className="size-4 text-destructive" /> Flagged batches from your company
          </CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link to="/batch-alerts">Open alerts</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {FLAGGED_BATCH_ALERTS.map((a) => (
            <div key={a.id} className="rounded-xl border border-border p-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="text-sm font-medium text-foreground">
                  {a.product} · {a.batch}
                </p>
                <StatusBadge
                  tone={a.severity === "High" ? "danger" : a.severity === "Medium" ? "warning" : "neutral"}
                >
                  {a.severity}
                </StatusBadge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {a.role} · {a.location} · {a.date}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}

function RegulatorDashboard() {
  const stats = [
    { label: "Total flags this month", value: REGULATOR.flagsThisMonth, hint: "Across all roles", icon: Flag },
    { label: "Open investigations", value: REGULATOR.openInvestigations, hint: "2 escalated", icon: ShieldAlert },
    { label: "Alerts issued", value: REGULATOR.alertsIssued, hint: "3 active regions", icon: BellRing },
    { label: "Reports generated", value: REGULATOR.reportsGenerated, hint: "This month", icon: History },
  ];
  const priority = INCIDENTS.filter((i) => i.severity === "High");

  return (
    <AppShell
      title={`Welcome, ${REGULATOR.name}`}
      subtitle={`${REGULATOR.agency} · ${REGULATOR.title}`}
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="rounded-2xl shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <s.icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/incidents">
            <Flag className="size-4" /> View all flags
          </Link>
        </Button>
        <Button asChild variant="secondary">
          <Link to="/compliance">
            <History className="size-4" /> Generate report
          </Link>
        </Button>
        <Button asChild variant="secondary">
          <Link to="/alert-management">
            <BellRing className="size-4" /> Issue alert
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/oversight">
            <Users className="size-4" /> Manage users
          </Link>
        </Button>
      </div>

      <Card className="mt-6 rounded-2xl border-destructive/20 shadow-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldAlert className="size-4 text-destructive" /> Priority alerts
          </CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link to="/incidents">Open incident queue</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {priority.map((i) => (
            <div key={i.id} className="rounded-xl border border-border p-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="text-sm font-medium text-foreground">
                  {i.medication} · {i.batch}
                </p>
                <StatusBadge tone={toneForState(i.status)}>{i.status}</StatusBadge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {i.id} · {i.flaggedByRole} · {i.location} · {i.date}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}

function AdminDashboard() {
  const pendingUsers = ADMIN_USERS.filter((u) => u.state === "Pending").length;

  return (
    <AppShell
      title={`Welcome, ${ADMIN.name}`}
      subtitle={`${ADMIN.org} · ${ADMIN.title}`}
      actions={
        <Button asChild>
          <Link to="/users">
            <Users className="size-4" /> Manage users
          </Link>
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
            <p className="mt-3 text-3xl font-semibold tracking-tight">{OFFLINE_QUEUE.pending}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Pending items · last sync {OFFLINE_QUEUE.lastSync}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild variant="secondary">
          <Link to="/permissions">
            <ShieldQuestion className="size-4" /> Roles & permissions
          </Link>
        </Button>
        <Button asChild variant="secondary">
          <Link to="/integrations">
            <Activity className="size-4" /> System integrations
          </Link>
        </Button>
        <Button asChild variant="secondary">
          <Link to="/audit-log">
            <ScrollText className="size-4" /> Audit log
          </Link>
        </Button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Users by role</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {ROLE_USER_COUNTS.map((r) => (
              <div
                key={r.role}
                className="flex items-center justify-between border-b border-border/60 pb-2 text-sm last:border-0 last:pb-0"
              >
                <span className="text-muted-foreground">{r.role}</span>
                <span className="font-semibold">{r.count.toLocaleString()}</span>
              </div>
            ))}
            <p className="pt-1 text-xs text-muted-foreground">
              {pendingUsers} account{pendingUsers === 1 ? "" : "s"} awaiting approval.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">System alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {SYSTEM_ALERTS.map((a) => (
              <div key={a.id} className="rounded-xl border border-border p-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-muted-foreground">{a.id}</span>
                  <StatusBadge tone={toneForState(a.severity)}>{a.severity}</StatusBadge>
                </div>
                <p className="mt-2 text-sm font-medium">{a.message}</p>
                <p className="mt-1 text-xs text-muted-foreground">{a.timestamp}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function DashboardPage() {
  const { role, roleId } = useRole();

  if (roleId === "consumer") return <ConsumerDashboard />;
  if (roleId === "pharmacy") return <PharmacistDashboard />;
  if (roleId === "hcp") return <HcpDashboard />;
  if (roleId === "manufacturer") return <PharmaDashboard />;
  if (roleId === "regulator") return <RegulatorDashboard />;
  if (roleId === "admin") return <AdminDashboard />;




  return (
    <AppShell
      title={`${role.label} dashboard`}
      subtitle={role.description}
      actions={
        <Button asChild>
          <Link to="/">
            <ScanLine className="size-4" /> Verify a pack
          </Link>
        </Button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS[roleId].map((s) => (
          <Card key={s.label} className="rounded-2xl shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <s.icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                {s.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{s.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Verification volume</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SCAN_TREND} margin={{ left: -18, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="authFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid var(--color-border)",
                    background: "var(--color-card)",
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="authentic"
                  stroke="var(--color-primary)"
                  fill="url(#authFill)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="flagged"
                  stroke="var(--color-destructive)"
                  fill="var(--color-destructive)"
                  fillOpacity={0.12}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Latest activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {SCANS.slice(0, 4).map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-border p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{s.product}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {s.scannedBy} · {s.timestamp}
                  </p>
                </div>
                <StatusBadge tone={toneForState(s.status)}>
                  {VERDICT_META[s.status].label}
                </StatusBadge>
              </div>
            ))}
            <div className="rounded-xl border border-destructive/25 bg-destructive-soft p-3">
              <p className="text-sm font-semibold text-destructive">
                {REPORTS.filter((r) => r.state !== "Closed").length} open counterfeit cases
              </p>
              <p className="text-xs text-muted-foreground">
                Most recent: {REPORTS[0]?.product ?? "—"} in {REPORTS[0]?.location ?? "—"}
              </p>

            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
