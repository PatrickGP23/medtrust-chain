export type Seg = {
  name: string;
  start: number; // seconds
  dur: number; // narration seconds
  title: string;
  bullets: string[];
  shots: string[];
  tint?: string;
};

const raw: Array<[string, number, number]> = [
  ["intro", 0.6, 10.61],
  ["problem", 11.608, 11.52],
  ["scan", 23.528, 13.2],
  ["authentic", 37.128, 13.97],
  ["counterfeit", 51.496, 9.72],
  ["report", 61.616, 10.01],
  ["track", 72.024, 10.25],
  ["regulator", 82.672, 14.52],
  ["pharma", 97.592, 8.71],
  ["admin", 106.704, 10.46],
  ["close", 117.568, 6.96],
];

const content: Record<
  string,
  { title: string; bullets: string[]; shots: string[]; tint?: string }
> = {
  intro: {
    title: "MedAuth",
    bullets: ["Blockchain-backed medication authentication", "Built for WISSEN Group"],
    shots: ["consumer-dashboard.png"],
  },
  problem: {
    title: "Counterfeits reach patients",
    bullets: ["Fake packs look identical", "Detected far too late"],
    shots: ["verify-counterfeit.png"],
    tint: "#E8563F",
  },
  scan: {
    title: "Scan any pack",
    bullets: ["Barcode checked against the ledger", "Works offline, syncs later"],
    shots: ["verify-empty.png", "history.png"],
  },
  authentic: {
    title: "Instant green verdict",
    bullets: ["Product, batch, expiry confirmed", "Plain-language proof of verification"],
    shots: ["verify-authentic.png", "verify-authentic-2.png"],
    tint: "#17C093",
  },
  counterfeit: {
    title: "Red alert on mismatch",
    bullets: ["Do not take the medication", "One tap to escalate"],
    shots: ["verify-counterfeit.png", "verify-counterfeit-2.png"],
    tint: "#E8563F",
  },
  report: {
    title: "Report in under a minute",
    bullets: ["Batch, location, severity, photo", "Consent-first, reference issued"],
    shots: ["report-form.png"],
  },
  track: {
    title: "Follow the case live",
    bullets: ["Submitted → Under review → Alert issued", "Reporters stay informed"],
    shots: ["track.png"],
  },
  regulator: {
    title: "Regulator command centre",
    bullets: ["Priority alerts and case queue", "Investigate, respond, issue alerts"],
    shots: ["incidents.png", "compliance.png"],
  },
  pharma: {
    title: "Manufacturer control",
    bullets: ["Products and batch registry", "Every custody event hashed"],
    shots: ["products.png", "supply-chain.png"],
  },
  admin: {
    title: "Run it with confidence",
    bullets: ["Users, roles and permissions", "API, ledger, database, sync queue"],
    shots: ["administration.png", "alerts.png"],
  },
  close: {
    title: "Verified medicine,\nfactory to patient",
    bullets: ["Six roles. One trusted record."],
    shots: ["pharmacy-dashboard.png"],
  },
};

export const FPS = 30;
export const TOTAL_SECONDS = 125.8;

export const SEGMENTS: Seg[] = raw.map(([name, start, dur], i) => {
  const next = raw[i + 1]?.[1] ?? TOTAL_SECONDS;
  return {
    name,
    start,
    dur: next - start,
    ...content[name],
  };
});
