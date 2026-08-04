import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocationPrecisionNote } from "@/components/location-precision-note";

const KEY = "medauth.consent";

/**
 * First-login privacy consent screen. Blocks the app until the user makes a
 * choice; the choice (with or without location) is stored locally.
 */
export function ConsentBanner() {
  const [decided, setDecided] = useState(true);

  useEffect(() => {
    setDecided(Boolean(window.localStorage.getItem(KEY)));
  }, []);

  if (decided) return null;

  function decide(value: "location-allowed" | "location-declined") {
    window.localStorage.setItem(KEY, value);
    setDecided(true);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-title"
      aria-describedby="consent-body"
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-lg">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </span>
        <h2 id="consent-title" className="mt-4 text-lg font-semibold text-foreground">
          Your privacy in MedAuth
        </h2>
        <p id="consent-body" className="mt-2 text-sm text-muted-foreground">
          MedAuth collects scan data to protect medication safety. Your location is optional and
          stored at city-level only.{" "}
          <Link to="/privacy" className="font-medium text-primary underline underline-offset-4">
            Read our privacy policy
          </Link>
          .
        </p>

        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li>• Barcode, batch and verdict are always recorded to detect counterfeits.</li>
          <li>• Location is used for regulatory reporting only and never stored precisely.</li>
          <li>• You can change these choices any time in Privacy settings.</li>
        </ul>

        <div className="mt-4">
          <LocationPrecisionNote />
        </div>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={() => decide("location-declined")}
            aria-label="Decline location sharing and continue"
          >
            Decline location
          </Button>
          <Button
            onClick={() => decide("location-allowed")}
            aria-label="Accept privacy notice and share city-level location"
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
