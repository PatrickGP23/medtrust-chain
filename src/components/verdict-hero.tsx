import { Check, X, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type Verdict = "authentic" | "counterfeit" | "unverifiable";

const CONFIG: Record<
  Verdict,
  { label: string; ring: string; badge: string; icon: typeof Check; sr: string }
> = {
  authentic: {
    label: "AUTHENTIC",
    ring: "bg-accent-soft text-accent ring-accent/25",
    badge: "bg-accent text-accent-foreground",
    icon: Check,
    sr: "Verified authentic",
  },
  counterfeit: {
    label: "POSSIBLE COUNTERFEIT",
    ring: "bg-destructive-soft text-destructive ring-destructive/25 animate-alert-pulse",
    badge: "bg-destructive text-destructive-foreground",
    icon: X,
    sr: "Possible counterfeit — do not consume",
  },
  unverifiable: {
    label: "UNVERIFIABLE",
    ring: "bg-muted text-muted-foreground ring-border",
    badge: "bg-muted-foreground text-background",
    icon: HelpCircle,
    sr: "Unverifiable pack",
  },
};

export function VerdictHero({
  verdict,
  caption,
  className,
}: {
  verdict: Verdict;
  caption?: string;
  className?: string;
}) {
  const c = CONFIG[verdict];
  const Icon = c.icon;

  return (
    <div className={cn("flex flex-col items-center gap-4 py-6 text-center", className)}>
      <span
        className={cn(
          "flex size-28 items-center justify-center rounded-full ring-8 animate-verdict-pop",
          c.ring,
        )}
        role="img"
        aria-label={c.sr}
      >
        <Icon className="size-14 animate-verdict-mark" strokeWidth={3} aria-hidden="true" />
      </span>

      <span
        className={cn(
          "inline-flex items-center rounded-full px-6 py-2.5 text-lg font-bold uppercase tracking-wide sm:text-xl",
          c.badge,
        )}
      >
        {c.label}
      </span>

      {caption ? <p className="text-sm text-muted-foreground">{caption}</p> : null}
    </div>
  );
}
