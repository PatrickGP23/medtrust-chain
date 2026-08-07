import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, CheckCircle2, Info, UploadCloud, X } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { LocationPrecisionNote } from "@/components/location-precision-note";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { DEMO_REFERENCE, submitDemoReport } from "@/lib/use-demo-report";


export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Report Suspicious Medication — MedAuth" },
      {
        name: "description",
        content:
          "Report a suspicious or suspected counterfeit medication with batch details, reason for concern, photos and severity.",
      },
      { property: "og:title", content: "Report Suspicious Medication — MedAuth" },
      {
        property: "og:description",
        content: "Send a good-faith report about a suspicious medication to the regulator.",
      },
    ],
  }),
  component: ReportPage,
});

const REASONS = [
  "Packaging looks damaged",
  "Unusual smell or appearance",
  "Price significantly lower than normal",
  "Seal was already broken",
  "Other",
] as const;

const SEVERITIES = ["Low", "Medium", "High"] as const;
const DESC_LIMIT = 300;

type Errors = Partial<
  Record<"medication" | "batch" | "reason" | "description" | "severity" | "consent", string>
>;

function ReportPage() {
  const [medication, setMedication] = useState("");
  const [batch, setBatch] = useState("");
  const [barcode, setBarcode] = useState("");
  const [location, setLocation] = useState("");
  const [purchased, setPurchased] = useState("");
  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const [severity, setSeverity] = useState<string>("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [reference, setReference] = useState<string | null>(null);
  const [submittedAt, setSubmittedAt] = useState("");

  function validate(): Errors {
    const next: Errors = {};
    if (!medication.trim()) next.medication = "Medication name is required.";
    if (!batch.trim()) next.batch = "Batch number is required.";
    if (!reason) next.reason = "Select a reason for concern.";
    if (description.length > DESC_LIMIT)
      next.description = `Description must be ${DESC_LIMIT} characters or fewer.`;
    if (!severity) next.severity = "Select a severity level.";
    if (!consent) next.consent = "You must confirm this report is made in good faith.";
    return next;
  }

  function addFiles(files: FileList | null) {
    if (!files) return;
    setPhotos((prev) => [...prev, ...Array.from(files).map((f) => f.name)]);
  }

  if (reference) {
    return (
      <AppShell title="Report submitted" subtitle="Thanks — your report has been received.">
        <div className="space-y-4">
          <Card className="rounded-2xl border-accent/25 bg-accent-soft shadow-card">
            <CardContent className="space-y-4 py-8 text-center">
              <div className="relative mx-auto flex size-24 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/20" />
                <span className="absolute inset-2 rounded-full bg-accent/15" />
                <CheckCircle2
                  className="relative size-16 animate-scale-in text-accent"
                  strokeWidth={2.2}
                />
              </div>
              <h2 className="text-[22px] font-semibold leading-tight text-foreground">
                Report Submitted Successfully
              </h2>
              <p className="text-sm text-muted-foreground">
                {medication} · batch {batch} · severity {severity}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-card">
            <CardContent className="space-y-3 py-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Reference number
                </p>
                <p className="font-mono text-xl font-semibold tracking-tight text-foreground">
                  {reference}
                </p>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                <span className="text-sm text-muted-foreground">Submitted</span>
                <span className="text-sm font-medium text-foreground">{submittedAt}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">Status</span>
                <StatusBadge tone="warning">Under Review</StatusBadge>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-primary/20 bg-primary-soft shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base text-primary">
                <Info className="size-4" /> What happens next?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5 text-[15px] leading-snug text-foreground">
                {[
                  "A case officer at the National Medicines Authority reviews your report within 24 hours.",
                  "The batch is checked against the blockchain ledger and the manufacturer's records.",
                  "If risk is confirmed, a regional alert and recall notice are issued to pharmacies.",
                  "You'll be notified of the outcome, and can track progress with your reference number.",
                ].map((line, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                      {i + 1}
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-2">
            <Button asChild size="lg">
              <Link to="/track">Track this report</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/dashboard">Return to dashboard</Link>
            </Button>
          </div>
        </div>
      </AppShell>
    );

  }

  return (
    <AppShell
      title="Report suspicious medication"
      subtitle="Tell us what looked wrong — reports go to the National Medicines Authority."
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <AlertTriangle className="size-4 text-destructive" /> Suspicious medication report
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            noValidate
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              const next = validate();
              setErrors(next);
              if (Object.keys(next).length > 0) return;
              setSubmittedAt(
                new Date().toLocaleString(undefined, {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              );
              submitDemoReport({
                medication,
                batch,
                barcode,
                location,
                severity: severity as "Low" | "Medium" | "High",
                reason,
                description,
              });
              setReference(DEMO_REFERENCE);

            }}
          >
            <Field id="medication" label="Medication name" required error={errors.medication}>
              <Input
                id="medication"
                value={medication}
                maxLength={80}
                aria-invalid={!!errors.medication}
                onChange={(e) => setMedication(e.target.value)}
                placeholder="e.g. Amoxicillin 500 mg"
              />
            </Field>

            <Field id="batch" label="Batch number" required error={errors.batch}>
              <Input
                id="batch"
                value={batch}
                maxLength={40}
                className="font-mono"
                aria-invalid={!!errors.batch}
                onChange={(e) => setBatch(e.target.value)}
                placeholder="e.g. AMX-2401-A"
              />
            </Field>

            <Field id="barcode" label="Barcode (optional)">
              <Input
                id="barcode"
                value={barcode}
                maxLength={40}
                className="font-mono"
                onChange={(e) => setBarcode(e.target.value)}
                placeholder="13-digit GS1 code"
              />
            </Field>

            <Field id="location" label="Purchase location">
              <Input
                id="location"
                value={location}
                maxLength={120}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Pharmacy or shop, city"
              />
              <LocationPrecisionNote />
            </Field>

            <Field id="purchased" label="Date of purchase">
              <Input
                id="purchased"
                type="date"
                value={purchased}
                onChange={(e) => setPurchased(e.target.value)}
              />
            </Field>

            <Field id="reason" label="Reason for concern" required error={errors.reason}>
              <Select value={reason} onValueChange={(v) => setReason(v)}>
                <SelectTrigger id="reason" aria-invalid={!!errors.reason}>
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  {REASONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field
              id="description"
              label="Additional description"
              error={errors.description}
            >
              <Textarea
                id="description"
                rows={5}
                value={description}
                aria-invalid={!!errors.description}
                onChange={(e) => setDescription(e.target.value.slice(0, DESC_LIMIT))}
                placeholder="Describe what you noticed…"
              />
              <p
                aria-live="polite"
                className={cn(
                  "text-right text-xs",
                  description.length >= DESC_LIMIT ? "text-destructive" : "text-muted-foreground",
                )}
              >
                {description.length}/{DESC_LIMIT} characters
              </p>
            </Field>

            <div className="space-y-2">
              <Label>Photo upload</Label>
              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  addFiles(e.dataTransfer.files);
                }}
                className={cn(
                  "flex min-h-[104px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-5 text-center text-sm transition-colors",
                  dragging
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-border bg-muted/40 text-muted-foreground hover:border-primary hover:text-primary",
                )}
              >
                <UploadCloud className="size-6" />
                <span>Drag and drop photos here, or tap to browse</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => addFiles(e.target.files)}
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
              <Label>
                Severity <span className="text-destructive">*</span>
              </Label>
              <RadioGroup
                value={severity}
                onValueChange={setSeverity}
                className="flex flex-col gap-2"
              >
                {SEVERITIES.map((s) => (
                  <label
                    key={s}
                    className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-border px-3 text-[15px] font-medium text-foreground"
                  >
                    <RadioGroupItem value={s} id={`sev-${s}`} />
                    {s}
                  </label>
                ))}
              </RadioGroup>
              {errors.severity ? <ErrorText>{errors.severity}</ErrorText> : null}
            </div>

            <div className="space-y-2">
              <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[15px] text-foreground">
                <Checkbox
                  checked={consent}
                  onCheckedChange={(v) => setConsent(v === true)}
                  className="mt-1"
                  aria-invalid={!!errors.consent}
                />
                I confirm this report is made in good faith
              </label>
              {errors.consent ? <ErrorText>{errors.consent}</ErrorText> : null}
            </div>

            <Button type="submit" size="lg" className="w-full">
              Submit Report
            </Button>
          </form>
        </CardContent>
      </Card>
    </AppShell>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label} {required ? <span className="text-destructive">*</span> : null}
      </Label>
      {children}
      {error ? <ErrorText>{error}</ErrorText> : null}
    </div>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="text-xs font-medium text-destructive">
      {children}
    </p>
  );
}
