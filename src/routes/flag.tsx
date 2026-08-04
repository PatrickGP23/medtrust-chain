import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Flag, Upload, X } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { LocationPrecisionNote } from "@/components/location-precision-note";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PHARMACY } from "@/lib/medauth";

type FlagSearch = { product?: string | undefined; batch?: string | undefined };

export const Route = createFileRoute("/flag")({
  validateSearch: (search: Record<string, unknown>): FlagSearch => ({
    product: typeof search["product"] === "string" ? search["product"].slice(0, 80) : undefined,
    batch: typeof search["batch"] === "string" ? search["batch"].slice(0, 40) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Submit a Counterfeit Flag — MedAuth" },
      {
        name: "description",
        content:
          "Pharmacists can report a suspected counterfeit medication with batch details, photos, severity and a description of the concern.",
      },
      { property: "og:title", content: "Submit a Counterfeit Flag — MedAuth" },
      {
        property: "og:description",
        content: "Report suspected counterfeit medication straight to the regulator.",
      },
    ],
  }),
  component: FlagPage,
});

const SEVERITIES = ["Low", "Medium", "High"] as const;

function FlagPage() {
  const search = useSearch({ from: "/flag" });
  const [product, setProduct] = useState(search.product ?? "Atorvastatin 20 mg");
  const [batch, setBatch] = useState(search.batch ?? "ATV-2312-K");
  const [purchased, setPurchased] = useState("2026-07-30");
  const [location, setLocation] = useState(PHARMACY.location);
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState<(typeof SEVERITIES)[number]>("High");
  const [photos, setPhotos] = useState<string[]>([]);
  const [reference, setReference] = useState<string | null>(null);

  if (reference) {
    return (
      <AppShell title="Flag submitted" subtitle="Thanks — the regulator has been notified.">
        <Card className="mx-auto max-w-xl rounded-2xl border-accent/25 bg-accent-soft shadow-card">
          <CardContent className="space-y-4 py-10 text-center">
            <CheckCircle2 className="mx-auto size-12 text-accent" />
            <p className="text-xl font-semibold text-foreground">
              Flag #{reference} submitted successfully
            </p>
            <p className="text-sm text-muted-foreground">
              {product} · batch {batch} · severity {severity}. A case officer at the National
              Medicines Authority will review it within 24 hours.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button asChild variant="outline">
                <Link to="/alerts">View regional alerts</Link>
              </Button>
              <Button onClick={() => setReference(null)}>Submit another flag</Button>
            </div>
          </CardContent>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell
      title="Submit a flag"
      subtitle="Report a suspected counterfeit or tampered pack to the regulator."
    >
      <Card className="mx-auto max-w-3xl rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Flag className="size-4 text-destructive" /> Counterfeit report
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (!description.trim()) return;
              setReference(String(700 + Math.floor(Math.random() * 300)));
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="product">Medication name</Label>
                <Input
                  id="product"
                  value={product}
                  maxLength={80}
                  onChange={(e) => setProduct(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="batch">Batch number</Label>
                <Input
                  id="batch"
                  value={batch}
                  maxLength={40}
                  onChange={(e) => setBatch(e.target.value)}
                  className="font-mono"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="purchased">Date of purchase</Label>
                <Input
                  id="purchased"
                  type="date"
                  value={purchased}
                  onChange={(e) => setPurchased(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Pharmacy location</Label>
                <Input
                  id="location"
                  value={location}
                  maxLength={120}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
                <LocationPrecisionNote />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description of concern</Label>
              <Textarea
                id="description"
                value={description}
                maxLength={1000}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                placeholder="Packaging, print quality, seal, tablet appearance, supplier details…"
                required
              />
              <p className="text-xs text-muted-foreground">{description.length}/1000</p>
            </div>

            <div className="space-y-2">
              <Label>Upload photos</Label>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border bg-muted/40 px-4 py-5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <Upload className="size-4" />
                Add photos of the pack, blister and barcode
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) =>
                    setPhotos((prev) => [
                      ...prev,
                      ...Array.from(e.target.files ?? []).map((f) => f.name),
                    ])
                  }
                />
              </label>
              {photos.length > 0 ? (
                <ul className="flex flex-wrap gap-2 pt-1">
                  {photos.map((name, i) => (
                    <li
                      key={name + i}
                      className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs"
                    >
                      {name}
                      <button
                        type="button"
                        aria-label={`Remove ${name}`}
                        onClick={() => setPhotos((prev) => prev.filter((_, j) => j !== i))}
                      >
                        <X className="size-3.5 text-muted-foreground" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label>Severity</Label>
              <div className="flex flex-wrap gap-2">
                {SEVERITIES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeverity(s)}
                    className={
                      s === severity
                        ? "rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                        : "rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground hover:border-primary hover:text-primary"
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full sm:w-auto">
              Submit flag
            </Button>
          </form>
        </CardContent>
      </Card>
    </AppShell>
  );
}
