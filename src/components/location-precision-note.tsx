import { MapPin } from "lucide-react";

/**
 * Data minimisation label shown on any form that collects location.
 */
export function LocationPrecisionNote({ className }: { className?: string }) {
  return (
    <p
      className={
        "inline-flex items-center gap-1.5 rounded-lg bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground " +
        (className ?? "")
      }
    >
      <MapPin className="size-3.5" aria-hidden="true" />
      Location precision: City level only
    </p>
  );
}
