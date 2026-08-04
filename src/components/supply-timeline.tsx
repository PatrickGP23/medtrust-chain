import { Factory, Warehouse, Truck, Store, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export type TimelineStep = {
  stage: string;
  date: string;
  location: string;
  done: boolean;
};

const ICONS = [Factory, Warehouse, Truck, Store, ShieldCheck];

export function SupplyTimeline({
  steps,
  className,
}: {
  steps: TimelineStep[];
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-border bg-primary-soft/40 p-5", className)}>
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">
        Supply chain timeline
      </p>

      <ol className="mt-5 grid gap-5 sm:grid-cols-5 sm:gap-x-3">
        {steps.map((step, i) => {
          const Icon = ICONS[i % ICONS.length] ?? ShieldCheck;
          return (
            <li key={step.stage} className="relative flex gap-3 sm:block sm:text-center">
              {i < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-[15px] top-9 h-[calc(100%+0.75rem)] w-0.5 sm:left-[calc(50%+1.5rem)] sm:top-4 sm:h-0.5 sm:w-[calc(100%-3rem)]",
                    steps[i + 1]?.done ? "bg-primary" : "bg-border",
                  )}
                />
              ) : null}

              <span
                className={cn(
                  "relative z-[1] flex size-8 shrink-0 items-center justify-center rounded-full border-2 sm:mx-auto",
                  step.done
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
              </span>

              <div className="min-w-0 break-words sm:mt-2 sm:px-1">
                <p
                  className={cn(
                    "text-[13px] font-semibold leading-tight",
                    step.done ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {step.stage}
                </p>
                <p className="text-xs text-muted-foreground">{step.date}</p>
                <p className="text-xs text-muted-foreground">{step.location}</p>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  {step.done ? "Complete" : "Pending"}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
