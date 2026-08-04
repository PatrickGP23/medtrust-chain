import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  HelpCircle,
  Flag,
  WifiOff,
  Link2,
  RefreshCw,
  Upload,
  Factory,
  Boxes,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { HowVerified } from "@/components/how-verified";
import { VerdictHero } from "@/components/verdict-hero";
import { SupplyTimeline, type TimelineStep } from "@/components/supply-timeline";
import { useOffline } from "@/lib/use-offline";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useRole } from "@/lib/use-role";
import {
  lookupPack,
  MANUFACTURER_ADDRESSES,
  PACKS,
  SUPPLY_EVENTS,
  VERDICT_META,
  type PackRecord,
} from "@/lib/medauth";

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "Scan & Verify Medication — MedAuth" },
      {
        name: "description",
        content:
          "Enter or scan a medication barcode and get an instant authentic, counterfeit or unverifiable verdict, with offline fallback.",
      },
      { property: "og:title", content: "Scan & Verify Medication — MedAuth" },
      {
        property: "og:description",
        content: "Instant medication authenticity checks with chain-of-custody proof.",
      },
    ],
  }),
  component: VerifyScreen,
});

type Result =
  | { kind: "found"; pack: PackRecord; at: string; offline: boolean }
  | { kind: "unknown"; code: string; at: string; offline: boolean };

function nowStamp() {
  return new Date().toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" });
}

function VerifyScreen() {
  const { roleId } = useRole();
  const hcp = roleId === "hcp";
  const pharmacist = roleId === "pharmacy" || hcp;
  const [code, setCode] = useState("");
  const [caseRef, setCaseRef] = useState("");
  const [clinicalNotes, setClinicalNotes] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [save, setSave] = useState(true);
  const [flagged, setFlagged] = useState(false);
  const [showChain, setShowChain] = useState(false);
  const { offline, setOffline, queueItem } = useOffline();

  function verify(value: string) {
    const trimmed = value.trim().slice(0, 40);
    if (!trimmed) return;
    setBusy(true);
    setResult(null);
    setFlagged(false);
    setShowChain(false);
    window.setTimeout(() => {
      const pack = lookupPack(trimmed);
      const at = nowStamp();
      setResult(
        pack
          ? { kind: "found", pack, at, offline }
          : { kind: "unknown", code: trimmed, at, offline },
      );
      setBusy(false);
      if (offline) queueItem();
    }, 500);
  }

  return (
    <AppShell
      title="Scan & verify"
      subtitle="Check a pack against the MedAuth ledger before you take it."
      actions={
        <label className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground">
          <WifiOff className="size-3.5" />
          Simulate offline
          <Switch checked={offline} onCheckedChange={setOffline} aria-label="Simulate offline mode" />
        </label>
      }
    >
      {offline ? (
        <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3">
          <WifiOff className="size-4 text-warning-foreground" />
          <p className="text-sm font-semibold text-foreground">
            You are offline — showing cached result
          </p>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <RefreshCw className="size-3.5" /> Results will sync when you reconnect
          </span>
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ScanLine className="size-4 text-primary" /> Barcode
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                verify(code);
              }}
            >
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter barcode or scan"
                maxLength={40}
                className="h-11 flex-1 font-mono"
                aria-label="Enter barcode or scan"
              />
              <Button type="submit" size="lg" className="h-11" disabled={busy}>
                {busy ? "Verifying…" : "Verify Now"}
              </Button>
            </form>

            <div className="rounded-xl border border-dashed border-border bg-muted/50 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Try a sample pack
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[...PACKS.map((p) => p.barcode), "8907777333222"].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => {
                      setCode(b);
                      verify(b);
                    }}
                    className="rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs transition-colors hover:border-primary hover:text-primary"
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>


            {hcp ? (
              <div className="space-y-1.5 rounded-xl border border-border p-4">
                <Label htmlFor="case-ref" className="text-sm font-medium">
                  Patient case reference <span className="text-muted-foreground">(optional)</span>
                </Label>
                <p className="text-xs text-muted-foreground">
                  Links this verification to a patient record for auditing.
                </p>
                <Input
                  id="case-ref"
                  value={caseRef}
                  maxLength={40}
                  onChange={(e) => setCaseRef(e.target.value)}
                  placeholder="e.g. CASE-4471"
                  className="mt-2 font-mono"
                />
              </div>
            ) : null}

            <div className="flex items-center justify-between rounded-xl border border-border p-4">
              <div>
                <Label htmlFor="save-history" className="text-sm font-medium">
                  Save to history
                </Label>
                <p className="text-xs text-muted-foreground">
                  Keep this verification in your personal scan log.
                </p>
              </div>
              <Switch id="save-history" checked={save} onCheckedChange={setSave} />
            </div>

            {result ? (
              <>
                <ResultCard
                  pharmacist={pharmacist}
                  result={result}
                  flagged={flagged}
                  onFlag={() => setFlagged(true)}
                  showChain={showChain}
                  onToggleChain={() => setShowChain((v) => !v)}
                />
                {hcp ? (
                  <div className="space-y-2 rounded-xl border border-border p-4">
                    <Label htmlFor="clinical-notes" className="text-sm font-medium">
                      Add notes for patient record
                    </Label>
                    <Textarea
                      id="clinical-notes"
                      rows={3}
                      maxLength={600}
                      value={clinicalNotes}
                      onChange={(e) => setClinicalNotes(e.target.value)}
                      placeholder="Clinical observations, administration decision, follow-up…"
                    />
                    <p className="text-xs text-muted-foreground">
                      {caseRef
                        ? `Will be attached to ${caseRef}.`
                        : "Add a patient case reference above to attach these notes."}
                    </p>
                  </div>
                ) : null}
              </>
            ) : null}
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="text-base">What the verdicts mean</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            {[
              ["AUTHENTIC", "The serial matches a manufacturer-minted ledger identity and has a clean custody trail."],
              ["POSSIBLE COUNTERFEIT", "No matching ledger identity, or the serial has been reused. Do not consume."],
              ["UNVERIFIABLE", "The pack is not enrolled in MedAuth, or the ledger could not be reached."],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="font-semibold text-foreground">{k}</p>
                <p>{v}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function ResultCard({
  result,
  flagged,
  onFlag,
  showChain,
  onToggleChain,
  pharmacist,
}: {
  pharmacist: boolean;
  result: Result;
  flagged: boolean;
  onFlag: () => void;
  showChain: boolean;
  onToggleChain: () => void;
}) {
  const counterfeit = result.kind === "unknown" || result.pack.status === "counterfeit";
  const unverifiable = result.kind === "unknown";
  const authentic = result.kind === "found" && result.pack.status === "authentic";

  const label = authentic
    ? "AUTHENTIC"
    : result.kind === "found" && result.pack.status === "counterfeit"
      ? "POSSIBLE COUNTERFEIT"
      : result.kind === "found"
        ? VERDICT_META[result.pack.status].label.toUpperCase()
        : "UNVERIFIABLE";

  const tone = authentic ? "success" : counterfeit && !unverifiable ? "danger" : unverifiable ? "neutral" : "warning";

  return (
    <div className="space-y-4">
      {counterfeit && !unverifiable ? (
        <div className="flex items-center gap-3 rounded-xl border border-destructive/25 bg-destructive-soft px-4 py-3">
          <ShieldAlert className="size-5 shrink-0 text-destructive" />
          <p className="text-sm font-semibold text-destructive">
            This medication may be counterfeit. Do not consume.
          </p>
        </div>
      ) : null}

      <div className="rounded-2xl border border-border bg-card p-5">
        <VerdictHero
          verdict={authentic ? "authentic" : unverifiable ? "unverifiable" : "counterfeit"}
          caption={`Verified ${result.at}`}
        />

        <div className="flex flex-wrap items-start justify-between gap-3 border-t border-border pt-5">
          <div className="flex items-start gap-3">
            {authentic ? (
              <ShieldCheck className="size-6 text-accent" />
            ) : unverifiable ? (
              <HelpCircle className="size-6 text-muted-foreground" />
            ) : (
              <ShieldAlert className="size-6 text-destructive" />
            )}
            <div>
              <p className="text-lg font-semibold text-foreground">
                {result.kind === "found"
                  ? `${result.pack.product} ${result.pack.strength}`
                  : "Unknown medication"}
              </p>
              <p className="text-sm text-muted-foreground">
                {result.kind === "found"
                  ? result.pack.manufacturer
                  : `Serial ${result.code} is not enrolled in MedAuth.`}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <StatusBadge tone={tone} className="px-4 py-2 text-base">
              {label}
            </StatusBadge>
            {result.offline ? (
              <StatusBadge tone="neutral">
                <WifiOff className="size-3" /> Offline verification
              </StatusBadge>
            ) : null}
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {[
            ["Batch number", result.kind === "found" ? result.pack.batch : "—"],
            ["Expiry date", result.kind === "found" ? result.pack.expiry : "—"],
            ["Verified at", result.at],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">{k}</dt>
              <dd className="text-sm font-medium text-foreground">{v}</dd>
            </div>
          ))}
        </dl>

        {result.kind === "found" ? (
          <SupplyTimeline className="mt-6" steps={timelineSteps(result.pack, result.at)} />
        ) : null}

        {pharmacist && result.kind === "found" ? (
          <PharmacistPanel pack={result.pack} />
        ) : null}

        {result.offline ? (
          <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <RefreshCw className="size-3.5" /> Results will sync when you reconnect.
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {result.kind === "found" ? (
            <button
              type="button"
              onClick={onToggleChain}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              <Link2 className="size-4" />
              {showChain
                ? "Hide detailed blockchain record"
                : "View detailed blockchain record"}
            </button>
          ) : null}
          <Button
            variant={counterfeit && !unverifiable ? "destructive" : "outline"}
            onClick={onFlag}
            disabled={flagged}
            className="ml-auto"
          >
            <Flag className="size-4" />
            {flagged ? "Flag details below" : "Flag as counterfeit"}
          </Button>
        </div>

        {pharmacist && flagged ? (
          <FlagPanel
            product={result.kind === "found" ? result.pack.product : "Unknown medication"}
            batch={result.kind === "found" ? result.pack.batch : ""}
          />
        ) : null}

        <HowVerified offline={Boolean(result.offline)} />

        {showChain && result.kind === "found" ? (
          <ol className="mt-5 space-y-3 rounded-xl border border-border bg-muted/40 p-4">
            {result.pack.chain.map((e) => (
              <li key={e.stage + e.hash} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="w-24 text-sm font-medium text-foreground">{e.stage}</span>
                <span className="text-sm text-muted-foreground">{e.actor}</span>
                <span className="ml-auto font-mono text-xs text-muted-foreground">
                  {e.timestamp} · {e.hash}
                </span>
              </li>
            ))}
          </ol>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground">
        Need your past checks?{" "}
        <Link to="/history" className="font-medium text-primary underline-offset-4 hover:underline">
          Open verification history
        </Link>
      </p>
    </div>
  );
}

const TIMELINE_STAGES: { label: string; ledger: string }[] = [
  { label: "Manufactured", ledger: "Manufacture" },
  { label: "Warehouse", ledger: "Warehouse" },
  { label: "Distributor", ledger: "Distribution" },
  { label: "Pharmacy", ledger: "Pharmacy" },
];

function timelineSteps(pack: PackRecord, verifiedAt: string): TimelineStep[] {
  const events = SUPPLY_EVENTS[pack.batch] ?? [];

  const steps: TimelineStep[] = TIMELINE_STAGES.map(({ label, ledger }) => {
    const event = events.find((e) => e.stage === ledger);
    if (event) {
      return { stage: label, date: event.timestamp, location: event.location, done: true };
    }
    if (ledger === "Manufacture") {
      return {
        stage: label,
        date: pack.manufactured,
        location: pack.manufacturer,
        done: pack.status !== "counterfeit",
      };
    }
    const fallback = pack.chain.find((c) =>
      ledger === "Distribution"
        ? c.stage === "Shipped"
        : ledger === "Pharmacy"
          ? c.stage === "Received" || c.stage === "Dispensed"
          : false,
    );
    return fallback
      ? { stage: label, date: fallback.timestamp, location: fallback.actor, done: true }
      : { stage: label, date: "Awaiting event", location: "—", done: false };
  });

  steps.push({
    stage: "Verified",
    date: verifiedAt,
    location: "MedAuth ledger check",
    done: true,
  });

  return steps;
}

function PharmacistPanel({ pack }: { pack: PackRecord }) {
  const address = MANUFACTURER_ADDRESSES[pack.manufacturer] ?? "Address not on ledger";
  const first = pack.chain[0];
  const last = pack.chain[pack.chain.length - 1];

  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-border bg-muted/40 p-4">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          <Boxes className="size-3.5" /> Full batch details
        </p>
        <dl className="mt-3 space-y-1.5 text-sm">
          {[
            ["Batch", pack.batch],
            ["Strength", pack.strength],
            ["Manufactured", pack.manufactured],
            ["Expiry", pack.expiry],
            ["Ledger status", VERDICT_META[pack.status].label],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="font-medium text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="rounded-xl border border-border bg-muted/40 p-4">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          <Factory className="size-3.5" /> Manufacturer & supply chain
        </p>
        <p className="mt-3 text-sm font-medium text-foreground">{pack.manufacturer}</p>
        <p className="text-sm text-muted-foreground">{address}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          {pack.chain.length} custody event{pack.chain.length === 1 ? "" : "s"} recorded
          {first ? ` — first: ${first.stage} by ${first.actor}` : ""}
          {last && last !== first ? `, latest: ${last.stage} by ${last.actor}.` : "."}
        </p>
      </div>
    </div>
  );
}

function FlagPanel({ product, batch }: { product: string; batch: string }) {
  const [notes, setNotes] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);

  return (
    <div className="mt-5 space-y-3 rounded-xl border border-destructive/25 bg-destructive-soft p-4">
      <p className="text-sm font-semibold text-destructive">Flag as counterfeit</p>
      <Textarea
        value={notes}
        maxLength={600}
        onChange={(e) => setNotes(e.target.value)}
        rows={3}
        placeholder="Notes — packaging, seal, print quality, supplier…"
        aria-label="Counterfeit notes"
      />
      <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border bg-card px-3 py-2.5 text-xs text-muted-foreground hover:border-primary hover:text-primary">
        <Upload className="size-3.5" />
        {photos.length > 0 ? `${photos.length} photo(s) attached` : "Attach photos"}
        <input
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) =>
            setPhotos(Array.from(e.target.files ?? []).map((f) => f.name))
          }
        />
      </label>
      <Button asChild variant="destructive" size="sm">
        <Link to="/flag" search={{ product, batch }}>
          Continue to full flag form
        </Link>
      </Button>
    </div>
  );
}
