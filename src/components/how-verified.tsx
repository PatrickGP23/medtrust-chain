import { useState } from "react";
import { ChevronDown, Database, Link2, ShieldCheck, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Transparency panel shown on every verification result.
 */
export function HowVerified({ offline = false }: { offline?: boolean }) {
  const [open, setOpen] = useState(false);

  const steps = [
    {
      icon: Database,
      title: "1. Registry lookup",
      body: "The barcode serial is matched against the MedAuth product registry, which manufacturers populate when a batch is released.",
    },
    {
      icon: Link2,
      title: "2. Ledger check",
      body: "Each supply chain event (manufacture, warehouse, distribution, dispensing) is written to a permissioned blockchain. We recompute the hash chain to confirm no record was altered or duplicated.",
    },
    {
      icon: ShieldCheck,
      title: "3. Verdict",
      body: "Authentic means registry and ledger agree. Possible counterfeit means the serial is duplicated, recalled or the chain is broken. Unverifiable means the serial is not enrolled — it is not proof of a fake.",
    },
  ];

  return (
    <div className="mt-5 rounded-xl border border-border bg-muted/40">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="how-verified-panel"
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-foreground"
      >
        How was this verified?
        <ChevronDown
          className={cn("size-4 shrink-0 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div id="how-verified-panel" className="space-y-3 border-t border-border px-4 py-4">
          {steps.map((s) => (
            <div key={s.title} className="flex gap-3">
              <s.icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-foreground">{s.title}</p>
                <p className="text-sm text-muted-foreground">{s.body}</p>
              </div>
            </div>
          ))}
          {offline ? (
            <p className="flex gap-3 text-sm text-muted-foreground">
              <WifiOff className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              This result came from a cached copy of the registry taken at the last sync. It is
              re-checked against the live ledger when you reconnect.
            </p>
          ) : null}
          <p className="text-xs text-muted-foreground">
            No personal identity data is written to the ledger — only the serial, the verdict and,
            if you allowed it, a city-level location.
          </p>
        </div>
      ) : null}
    </div>
  );
}
