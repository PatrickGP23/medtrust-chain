import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  ScanLine,
  Clock,
  Search,
  Link2,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { lookupPack, PACKS, VERDICT_META, type PackRecord } from "@/lib/medauth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MedAuth — Verify Medication Authenticity | WISSEN Group" },
      {
        name: "description",
        content:
          "Scan or enter a medication barcode to check it against MedAuth's blockchain-backed ledger and confirm whether the pack is authentic, recalled or counterfeit.",
      },
      { property: "og:title", content: "MedAuth — Verify Medication Authenticity" },
      {
        property: "og:description",
        content:
          "Blockchain-backed medication verification for manufacturers, distributors, pharmacies, regulators and patients.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VerifyPage,
});

type Result = { kind: "found"; pack: PackRecord } | { kind: "missing"; code: string };

function VerifyPage() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [scanning, setScanning] = useState(false);

  function submit(value: string) {
    const trimmed = value.trim();
    if (!trimmed) return;
    setScanning(true);
    setResult(null);
    window.setTimeout(() => {
      const pack = lookupPack(trimmed);
      setResult(pack ? { kind: "found", pack } : { kind: "missing", code: trimmed });
      setScanning(false);
    }, 600);
  }

  return (
    <AppShell
      title="Verify a medication pack"
      subtitle="Scan the 2D barcode or key in the serial printed on the carton."
    >
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <Card className="rounded-2xl border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ScanLine className="size-4 text-primary" /> Barcode check
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                submit(code);
              }}
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. 8901234567890"
                  inputMode="numeric"
                  className="h-11 pl-9 font-mono"
                  aria-label="Medication barcode"
                />
              </div>
              <Button type="submit" size="lg" disabled={scanning} className="h-11">
                {scanning ? "Checking ledger…" : "Verify"}
              </Button>
            </form>

            <div className="rounded-xl border border-dashed border-border bg-muted/50 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Sample packs
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PACKS.map((p) => (
                  <button
                    key={p.barcode}
                    type="button"
                    onClick={() => {
                      setCode(p.barcode);
                      submit(p.barcode);
                    }}
                    className="rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {p.barcode}
                  </button>
                ))}
              </div>
            </div>

            {result ? <Verdict result={result} /> : null}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border shadow-card">
          <CardHeader>
            <CardTitle className="text-base">How MedAuth verifies a pack</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            {[
              ["Serial lookup", "The scanned GS1 serial is matched against the minted identity registered by the manufacturer."],
              ["Ledger proof", "Each custody event is written to an immutable blockchain record that cannot be back-dated."],
              ["Status rules", "Recall notices, expiry dates and duplicate-scan patterns are applied before a verdict is returned."],
              ["Reporting", "Any counterfeit verdict raises a case for the regulator with location and scanner details."],
            ].map(([heading, body], i) => (
              <div key={heading} className="flex gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-foreground">{heading}</p>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function Verdict({ result }: { result: Result }) {
  if (result.kind === "missing") {
    return (
      <div className="rounded-2xl border border-destructive/25 bg-destructive-soft p-5">
        <div className="flex items-center gap-3">
          <ShieldAlert className="size-6 text-destructive" />
          <div>
            <p className="text-lg font-semibold text-destructive">No ledger record found</p>
            <p className="text-sm text-muted-foreground">
              Serial <span className="font-mono">{result.code}</span> is not registered. Treat this
              pack as suspect and report it.
            </p>
          </div>
        </div>
        <Button variant="destructive" className="mt-4">
          Report suspected counterfeit
        </Button>
      </div>
    );
  }

  const { pack } = result;
  const meta = VERDICT_META[pack.status];
  const good = meta.tone === "success";

  return (
    <div
      className={
        good
          ? "rounded-2xl border border-accent/25 bg-accent-soft p-5"
          : meta.tone === "danger"
            ? "rounded-2xl border border-destructive/25 bg-destructive-soft p-5"
            : "rounded-2xl border border-warning/30 bg-warning/10 p-5"
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {good ? (
            <ShieldCheck className="size-6 text-accent" />
          ) : meta.tone === "danger" ? (
            <ShieldAlert className="size-6 text-destructive" />
          ) : (
            <Clock className="size-6 text-warning-foreground" />
          )}
          <div>
            <p className="text-lg font-semibold text-foreground">
              {pack.product} {pack.strength}
            </p>
            <p className="text-sm text-muted-foreground">{pack.note}</p>
          </div>
        </div>
        <StatusBadge tone={meta.tone}>{meta.label}</StatusBadge>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["Batch", pack.batch],
          ["Manufacturer", pack.manufacturer],
          ["Manufactured", pack.manufactured],
          ["Expiry", pack.expiry],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">{k}</dt>
            <dd className="text-sm font-medium text-foreground">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 rounded-xl border border-border bg-card p-4">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          <Link2 className="size-3.5" /> Chain of custody
        </p>
        <ol className="mt-3 space-y-3">
          {pack.chain.map((e) => (
            <li key={e.hash + e.stage} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="w-24 text-sm font-medium text-foreground">{e.stage}</span>
              <span className="text-sm text-muted-foreground">{e.actor}</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">
                {e.timestamp} · {e.hash}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
