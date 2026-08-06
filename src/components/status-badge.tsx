import { cn } from "@/lib/utils";

type Tone = "success" | "danger" | "warning" | "neutral" | "info";

const TONES: Record<Tone, string> = {
  success: "bg-accent-soft text-accent border-accent/20",
  danger: "bg-destructive-soft text-destructive border-destructive/20",
  warning: "bg-warning/15 text-warning-foreground border-warning/30",
  info: "bg-primary-soft text-primary border-primary/20",
  neutral: "bg-muted text-muted-foreground border-border",
};

export function StatusBadge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold tracking-tight",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function toneForState(state: string): Tone {
  const s = state.toLowerCase();
  if (["released", "delivered", "active", "closed", "authentic", "resolved", "verified"].includes(s))
    return "success";
  if (
    ["recalled", "held", "suspended", "critical", "counterfeit", "flagged", "escalated", "failed"].includes(s)
  )
    return "danger";
  if (
    ["in transit", "dispatched", "investigating", "under investigation", "high", "expired", "pending"].includes(s)
  )
    return "warning";
  if (["in production", "open", "medium", "in review", "under review"].includes(s)) return "info";
  return "neutral";
}

