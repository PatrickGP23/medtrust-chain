import { useSyncExternalStore } from "react";
import type { Incident } from "./medauth";

export const DEMO_REFERENCE = "#MED-2025-4821";
export const DEMO_INCIDENT_ID = "MED-2025-4821";

export type DemoReport = {
  reference: string;
  medication: string;
  batch: string;
  barcode: string;
  location: string;
  severity: "Low" | "Medium" | "High";
  reason: string;
  description: string;
  submittedAt: string;
  reviewedAt: string | null;
  alertIssuedAt: string | null;
  alertRegion: string | null;
};

const KEY = "medauth.demo-report";

let report: DemoReport | null = null;
let hydrated = false;
const listeners = new Set<() => void>();

const persist = () => {
  try {
    if (report) window.localStorage.setItem(KEY, JSON.stringify(report));
    else window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
};

const emit = () => {
  persist();
  listeners.forEach((l) => l());
};

const hydrate = () => {
  if (hydrated) return;
  hydrated = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      report = JSON.parse(raw) as DemoReport;
      listeners.forEach((l) => l());
    }
  } catch {
    /* ignore */
  }
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  hydrate();
  return () => listeners.delete(l);
};
const getSnapshot = () => report;

const stamp = () =>
  new Date().toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export function useDemoReport() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function submitDemoReport(input: {
  medication: string;
  batch: string;
  barcode?: string;
  location?: string;
  severity: "Low" | "Medium" | "High";
  reason: string;
  description: string;
}) {
  report = {
    reference: DEMO_REFERENCE,
    medication: input.medication,
    batch: input.batch,
    barcode: input.barcode ?? "—",
    location: input.location?.trim() ? input.location : "Greenfield Pharmacy, Brisbane QLD",
    severity: input.severity,
    reason: input.reason,
    description: input.description,
    submittedAt: stamp(),
    reviewedAt: null,
    alertIssuedAt: null,
    alertRegion: null,
  };
  emit();
  return report;
}

export function markDemoReportReviewed() {
  if (!report || report.reviewedAt) return;
  report = { ...report, reviewedAt: stamp() };
  emit();
}

export function markDemoReportAlerted(region: string) {
  if (!report) return;
  report = {
    ...report,
    reviewedAt: report.reviewedAt ?? stamp(),
    alertIssuedAt: stamp(),
    alertRegion: region,
  };
  emit();
}

export function demoIncidentFrom(r: DemoReport): Incident {
  return {
    id: DEMO_INCIDENT_ID,
    medication: r.medication,
    batch: r.batch,
    flaggedBy: "Maya Chen",
    flaggedByRole: "Consumer",
    location: r.location,
    date: new Date().toISOString().slice(0, 10),
    severity: r.severity,
    status: "Open",
    description: `${r.reason}. ${r.description || "No further description provided."}`,
    chain: [
      {
        stage: "Report received",
        actor: "MedAuth public portal",
        timestamp: r.submittedAt,
        hash: "—",
      },
    ],
    companyResponse: null,
  };
}
