import {
  LayoutDashboard,
  ScanLine,
  PackageCheck,
  Truck,
  Boxes,
  ShieldAlert,
  Users,
  History,
  Lock,
  Flag,
  BellRing,
  Undo2,
  FileText,
  Pill,
  Workflow,
  ShieldCheck,
  Activity,
  ScrollText,
  Settings2,

  type LucideIcon,
  AlertTriangle,
  FileSearch,
} from "lucide-react";

export type RoleId =
  | "manufacturer"
  | "distributor"
  | "pharmacy"
  | "hcp"
  | "consumer"
  | "regulator"
  | "admin";

export type Role = {
  id: RoleId;
  label: string;
  org: string;
  description: string;
};

export const ROLES: Role[] = [
  {
    id: "manufacturer",
    label: "Manufacturer",
    org: "WISSEN Pharma Works",
    description: "Registers batches and mints blockchain serial identities.",
  },
  {
    id: "distributor",
    label: "Distributor",
    org: "WISSEN Logistics",
    description: "Moves verified shipments across the supply chain.",
  },
  {
    id: "pharmacy",
    label: "Pharmacy",
    org: "Greenfield Pharmacy",
    description: "Receives stock and dispenses authenticated medication.",
  },
  {
    id: "hcp",
    label: "Healthcare Professional",
    org: "Northside Hospital",
    description: "Verifies medication at the point of care and reviews recalls.",
  },
  {
    id: "consumer",
    label: "Consumer",
    org: "Public portal",
    description: "Scans a pack barcode to confirm authenticity.",
  },
  {
    id: "regulator",
    label: "Regulator",
    org: "National Medicines Authority",
    description: "Monitors counterfeit alerts and issues recalls.",
  },
  {
    id: "admin",
    label: "System Admin",
    org: "WISSEN Group",
    description: "Manages users, roles and ledger health.",
  },
];

export type NavItem = { label: string; to: string; icon: LucideIcon };

const ITEM = {
  dashboard: { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  verify: { label: "Verify Pack", to: "/", icon: ScanLine },
  scans: { label: "Scan History", to: "/scans", icon: ScanLine },
  batches: { label: "Batches", to: "/batches", icon: PackageCheck },
  shipments: { label: "Shipments", to: "/shipments", icon: Truck },
  inventory: { label: "Inventory", to: "/inventory", icon: Boxes },
  reports: { label: "Counterfeit Reports", to: "/reports", icon: ShieldAlert },
  users: { label: "Users & Roles", to: "/users", icon: Users },
  scanVerify: { label: "Scan & Verify", to: "/verify", icon: ScanLine },
  history: { label: "Verification History", to: "/history", icon: History },
  privacy: { label: "Privacy Settings", to: "/privacy", icon: Lock },
  flag: { label: "Submit Flag", to: "/flag", icon: Flag },
  report: { label: "Report Medication", to: "/report", icon: AlertTriangle },
  track: { label: "Track Report", to: "/track", icon: FileSearch },
  alerts: { label: "Regional Alerts", to: "/alerts", icon: BellRing },
  recalls: { label: "Batch Recall Alerts", to: "/recalls", icon: Undo2 },
  proReports: { label: "Professional Reports", to: "/pro-reports", icon: FileText },
  products: { label: "Products", to: "/products", icon: Pill },
  supplyChain: { label: "Supply Chain Events", to: "/supply-chain", icon: Workflow },
  batchAlerts: { label: "Flagged Batch Alerts", to: "/batch-alerts", icon: ShieldAlert },
  incidents: { label: "Incident Management", to: "/incidents", icon: Flag },
  alertMgmt: { label: "Alert Management", to: "/alert-management", icon: BellRing },
  compliance: { label: "Compliance Reports", to: "/compliance", icon: FileText },
  oversight: { label: "User Oversight", to: "/oversight", icon: Users },
  permissions: { label: "Roles & Permissions", to: "/permissions", icon: ShieldCheck },
  integrations: { label: "System Integrations", to: "/integrations", icon: Activity },
  auditLog: { label: "Audit Log", to: "/audit-log", icon: ScrollText },
  administration: { label: "Administration", to: "/administration", icon: Settings2 },
} satisfies Record<string, NavItem>;

export const NAV_BY_ROLE: Record<RoleId, NavItem[]> = {
  manufacturer: [
    ITEM.dashboard,
    ITEM.products,
    ITEM.batches,
    ITEM.supplyChain,
    ITEM.batchAlerts,
    ITEM.shipments,
  ],
  distributor: [ITEM.dashboard, ITEM.shipments, ITEM.inventory, ITEM.scans],
  pharmacy: [ITEM.dashboard, ITEM.scanVerify, ITEM.report, ITEM.track, ITEM.flag, ITEM.alerts, ITEM.history, ITEM.inventory],
  hcp: [ITEM.dashboard, ITEM.scanVerify, ITEM.report, ITEM.track, ITEM.recalls, ITEM.proReports, ITEM.flag, ITEM.history],
  consumer: [ITEM.dashboard, ITEM.scanVerify, ITEM.report, ITEM.track, ITEM.history, ITEM.privacy],
  regulator: [
    ITEM.dashboard,
    ITEM.incidents,
    ITEM.alertMgmt,
    ITEM.compliance,
    ITEM.oversight,
  ],
  admin: [
    ITEM.dashboard,
    ITEM.administration,
    ITEM.permissions,
    ITEM.auditLog,
  ],
};



export type VerdictStatus =
  | "authentic"
  | "counterfeit"
  | "recalled"
  | "expired"
  | "unverifiable";

export type PackRecord = {
  barcode: string;
  product: string;
  strength: string;
  batch: string;
  manufacturer: string;
  manufactured: string;
  expiry: string;
  status: VerdictStatus;
  note: string;
  chain: { stage: string; actor: string; timestamp: string; hash: string }[];
};

export const PACKS: PackRecord[] = [
  {
    barcode: "8901234567890",
    product: "Amoxicillin",
    strength: "500 mg capsules",
    batch: "AMX-2401-A",
    manufacturer: "WISSEN Pharma Works",
    manufactured: "2026-01-14",
    expiry: "2028-01-13",
    status: "authentic",
    note: "Serial matches the ledger and has not been dispensed before.",
    chain: [
      { stage: "Minted", actor: "WISSEN Pharma Works", timestamp: "2026-01-14 09:12", hash: "0x9ac4…21f8" },
      { stage: "Shipped", actor: "WISSEN Logistics", timestamp: "2026-01-19 14:40", hash: "0x51de…8b02" },
      { stage: "Received", actor: "Greenfield Pharmacy", timestamp: "2026-01-23 08:05", hash: "0x77aa…c410" },
    ],
  },
  {
    barcode: "8909999000111",
    product: "Atorvastatin",
    strength: "20 mg tablets",
    batch: "ATV-2312-K",
    manufacturer: "Unregistered source",
    manufactured: "2025-12-02",
    expiry: "2027-12-01",
    status: "counterfeit",
    note: "No ledger entry exists for this serial. Do not dispense or consume.",
    chain: [
      { stage: "Scan attempt", actor: "Greenfield Pharmacy", timestamp: "2026-02-02 11:31", hash: "—" },
    ],
  },
  {
    barcode: "8905550123456",
    product: "Metformin",
    strength: "850 mg tablets",
    batch: "MET-2309-C",
    manufacturer: "WISSEN Pharma Works",
    manufactured: "2025-09-08",
    expiry: "2027-09-07",
    status: "recalled",
    note: "Batch MET-2309-C was recalled on 2026-01-30 for packaging integrity.",
    chain: [
      { stage: "Minted", actor: "WISSEN Pharma Works", timestamp: "2025-09-08 07:55", hash: "0x2b10…6d3c" },
      { stage: "Recalled", actor: "National Medicines Authority", timestamp: "2026-01-30 16:20", hash: "0xdd41…9a77" },
    ],
  },
  {
    barcode: "8901111222333",
    product: "Paracetamol",
    strength: "1 g tablets",
    batch: "PCM-2205-B",
    manufacturer: "WISSEN Pharma Works",
    manufactured: "2024-05-11",
    expiry: "2026-05-10",
    status: "expired",
    note: "Genuine pack, but past its expiry date. Return for safe disposal.",
    chain: [
      { stage: "Minted", actor: "WISSEN Pharma Works", timestamp: "2024-05-11 10:02", hash: "0x6f88…1e40" },
      { stage: "Dispensed", actor: "Greenfield Pharmacy", timestamp: "2024-08-02 12:44", hash: "0xa903…77b1" },
    ],
  },
];

export const VERDICT_META: Record<
  VerdictStatus,
  { label: string; tone: "success" | "danger" | "warning" | "neutral" }
> = {
  authentic: { label: "Authentic", tone: "success" },
  counterfeit: { label: "Counterfeit", tone: "danger" },
  recalled: { label: "Recalled", tone: "danger" },
  expired: { label: "Expired", tone: "warning" },
  unverifiable: { label: "Unverifiable", tone: "neutral" },
};

export const CONSUMER = {
  name: "Maya Chen",
  email: "maya.chen@example.com",
};

export type ConsumerScan = {
  id: string;
  date: string;
  product: string;
  batch: string;
  barcode: string;
  status: VerdictStatus;
};

export const CONSUMER_SCANS: ConsumerScan[] = [
  { id: "MS-2051", date: "2026-08-03 08:40", product: "Amoxicillin 500 mg", batch: "AMX-2401-A", barcode: "8901234567890", status: "authentic" },
  { id: "MS-2048", date: "2026-07-29 19:12", product: "Atorvastatin 20 mg", batch: "ATV-2312-K", barcode: "8909999000111", status: "counterfeit" },
  { id: "MS-2044", date: "2026-07-21 12:03", product: "Vitamin D3 1000 IU", batch: "VD3-2404-P", barcode: "8907777333222", status: "unverifiable" },
  { id: "MS-2039", date: "2026-07-14 09:55", product: "Metformin 850 mg", batch: "MET-2309-C", barcode: "8905550123456", status: "recalled" },
  { id: "MS-2033", date: "2026-07-02 17:26", product: "Amoxicillin 500 mg", batch: "AMX-2401-A", barcode: "8901234567890", status: "authentic" },
  { id: "MS-2027", date: "2026-06-18 10:11", product: "Paracetamol 1 g", batch: "PCM-2205-B", barcode: "8901111222333", status: "expired" },
];

export function lookupPack(code: string): PackRecord | null {
  const clean = code.replace(/\s|-/g, "");
  return PACKS.find((p) => p.barcode === clean) ?? null;
}

export type Batch = {
  id: string;
  product: string;
  units: number;
  released: string;
  expiry: string;
  state: "In production" | "Released" | "In transit" | "Recalled";
};

export const BATCHES: Batch[] = [
  { id: "AMX-2401-A", product: "Amoxicillin 500 mg", units: 24000, released: "2026-01-14", expiry: "2028-01-13", state: "Released" },
  { id: "MET-2309-C", product: "Metformin 850 mg", units: 40000, released: "2025-09-08", expiry: "2027-09-07", state: "Recalled" },
  { id: "IBU-2402-D", product: "Ibuprofen 400 mg", units: 18500, released: "2026-02-01", expiry: "2028-01-31", state: "In transit" },
  { id: "AZI-2403-F", product: "Azithromycin 250 mg", units: 9600, released: "—", expiry: "2028-03-12", state: "In production" },
];

export type Shipment = {
  id: string;
  from: string;
  to: string;
  batches: string;
  units: number;
  eta: string;
  state: "Dispatched" | "In transit" | "Delivered" | "Held";
};

export const SHIPMENTS: Shipment[] = [
  { id: "SHP-10241", from: "WISSEN Pharma Works", to: "Greenfield Pharmacy", batches: "AMX-2401-A", units: 4800, eta: "2026-02-06", state: "In transit" },
  { id: "SHP-10238", from: "WISSEN Pharma Works", to: "Northside Hospital", batches: "IBU-2402-D", units: 6200, eta: "2026-02-04", state: "Dispatched" },
  { id: "SHP-10225", from: "WISSEN Logistics", to: "Riverbend Chemist", batches: "MET-2309-C", units: 3000, eta: "2026-01-31", state: "Held" },
  { id: "SHP-10219", from: "WISSEN Logistics", to: "Greenfield Pharmacy", batches: "PCM-2205-B", units: 5100, eta: "2026-01-24", state: "Delivered" },
];

export type InventoryRow = {
  product: string;
  batch: string;
  onHand: number;
  expiry: string;
  verified: boolean;
};

export const INVENTORY: InventoryRow[] = [
  { product: "Amoxicillin 500 mg", batch: "AMX-2401-A", onHand: 420, expiry: "2028-01-13", verified: true },
  { product: "Ibuprofen 400 mg", batch: "IBU-2402-D", onHand: 260, expiry: "2028-01-31", verified: true },
  { product: "Metformin 850 mg", batch: "MET-2309-C", onHand: 85, expiry: "2027-09-07", verified: false },
  { product: "Paracetamol 1 g", batch: "PCM-2205-B", onHand: 40, expiry: "2026-05-10", verified: false },
];

export type Report = {
  id: string;
  product: string;
  barcode: string;
  reportedBy: string;
  location: string;
  date: string;
  severity: "Critical" | "High" | "Medium";
  state: "Open" | "Investigating" | "Closed";
};

export const REPORTS: Report[] = [
  { id: "CR-4471", product: "Atorvastatin 20 mg", barcode: "8909999000111", reportedBy: "Greenfield Pharmacy", location: "Brisbane, QLD", date: "2026-02-02", severity: "Critical", state: "Investigating" },
  { id: "CR-4468", product: "Amoxicillin 500 mg", barcode: "8901234500099", reportedBy: "Consumer scan", location: "Cairns, QLD", date: "2026-01-28", severity: "High", state: "Open" },
  { id: "CR-4452", product: "Metformin 850 mg", barcode: "8905550123456", reportedBy: "National Medicines Authority", location: "Sydney, NSW", date: "2026-01-30", severity: "High", state: "Investigating" },
  { id: "CR-4430", product: "Paracetamol 1 g", barcode: "8901111000777", reportedBy: "Riverbend Chemist", location: "Perth, WA", date: "2026-01-11", severity: "Medium", state: "Closed" },
];

export type ScanRow = {
  id: string;
  barcode: string;
  product: string;
  status: VerdictStatus;
  scannedBy: string;
  timestamp: string;
};

export const SCANS: ScanRow[] = [
  { id: "SC-90231", barcode: "8901234567890", product: "Amoxicillin 500 mg", status: "authentic", scannedBy: "Greenfield Pharmacy", timestamp: "2026-02-03 09:14" },
  { id: "SC-90230", barcode: "8909999000111", product: "Atorvastatin 20 mg", status: "counterfeit", scannedBy: "Greenfield Pharmacy", timestamp: "2026-02-02 11:31" },
  { id: "SC-90228", barcode: "8905550123456", product: "Metformin 850 mg", status: "recalled", scannedBy: "Consumer portal", timestamp: "2026-02-01 18:02" },
  { id: "SC-90224", barcode: "8901111222333", product: "Paracetamol 1 g", status: "expired", scannedBy: "Consumer portal", timestamp: "2026-01-30 07:48" },
  { id: "SC-90219", barcode: "8901234567890", product: "Amoxicillin 500 mg", status: "authentic", scannedBy: "Northside Hospital", timestamp: "2026-01-29 15:26" },
];

export type UserRow = {
  name: string;
  email: string;
  role: string;
  org: string;
  state: "Active" | "Pending" | "Suspended";
};

export const USERS: UserRow[] = [
  { name: "Amara Osei", email: "amara.osei@wissen.com", role: "Manufacturer", org: "WISSEN Pharma Works", state: "Active" },
  { name: "Dev Patel", email: "dev.patel@wissen.com", role: "Distributor", org: "WISSEN Logistics", state: "Active" },
  { name: "Lena Fischer", email: "lena@greenfieldrx.com", role: "Pharmacy", org: "Greenfield Pharmacy", state: "Active" },
  { name: "Tomas Silva", email: "t.silva@nma.gov", role: "Regulator", org: "National Medicines Authority", state: "Active" },
  { name: "Priya Raman", email: "priya.raman@wissen.com", role: "System Admin", org: "WISSEN Group", state: "Active" },
  { name: "Jordan Blake", email: "jordan.blake@riverbend.com", role: "Pharmacy", org: "Riverbend Chemist", state: "Pending" },
];

export const SCAN_TREND = [
  { month: "Sep", authentic: 1820, flagged: 24 },
  { month: "Oct", authentic: 2140, flagged: 31 },
  { month: "Nov", authentic: 2390, flagged: 28 },
  { month: "Dec", authentic: 2610, flagged: 44 },
  { month: "Jan", authentic: 3120, flagged: 57 },
  { month: "Feb", authentic: 1180, flagged: 19 },
];

/* ---------- Pharmacist ---------- */

export const PHARMACY = {
  name: "Lena Fischer",
  pharmacy: "Greenfield Pharmacy",
  location: "412 Boundary St, Brisbane, QLD 4000",
  todayScans: 86,
  flagsSubmitted: 4,
  regionalAlerts: 3,
};

export const MANUFACTURER_ADDRESSES: Record<string, string> = {
  "WISSEN Pharma Works": "Plot 12, Northgate Industrial Park, Brisbane, QLD 4013, Australia",
  "Unregistered source": "No registered address on the MedAuth ledger",
};

export type RegionalAlert = {
  id: string;
  product: string;
  region: string;
  level: "Low" | "Medium" | "High";
  date: string;
  detail: string;
};

export const REGIONAL_ALERTS: RegionalAlert[] = [
  { id: "AL-3312", product: "Atorvastatin 20 mg", region: "Brisbane North, QLD", level: "High", date: "2026-08-02", detail: "14 packs with cloned serials seized at two retail outlets." },
  { id: "AL-3308", product: "Metformin 850 mg", region: "Gold Coast, QLD", level: "Medium", date: "2026-07-28", detail: "Recalled batch MET-2309-C still circulating — quarantine on sight." },
  { id: "AL-3301", product: "Azithromycin 250 mg", region: "Ipswich, QLD", level: "Low", date: "2026-07-19", detail: "Single unverifiable pack reported; investigation open." },
];

export type PharmacyScan = {
  id: string;
  date: string;
  product: string;
  batch: string;
  barcode: string;
  manufacturer: string;
  expiry: string;
  supplier: string;
  status: VerdictStatus;
};

export const PHARMACY_SCANS: PharmacyScan[] = [
  { id: "PS-7741", date: "2026-08-04 09:02", product: "Amoxicillin 500 mg", batch: "AMX-2401-A", barcode: "8901234567890", manufacturer: "WISSEN Pharma Works", expiry: "2028-01-13", supplier: "WISSEN Logistics", status: "authentic" },
  { id: "PS-7740", date: "2026-08-04 08:47", product: "Atorvastatin 20 mg", batch: "ATV-2312-K", barcode: "8909999000111", manufacturer: "Unregistered source", expiry: "2027-12-01", supplier: "Unknown", status: "counterfeit" },
  { id: "PS-7736", date: "2026-08-03 16:20", product: "Metformin 850 mg", batch: "MET-2309-C", barcode: "8905550123456", manufacturer: "WISSEN Pharma Works", expiry: "2027-09-07", supplier: "WISSEN Logistics", status: "recalled" },
  { id: "PS-7733", date: "2026-08-03 11:05", product: "Ibuprofen 400 mg", batch: "IBU-2402-D", barcode: "8903334445556", manufacturer: "WISSEN Pharma Works", expiry: "2028-01-31", supplier: "WISSEN Logistics", status: "authentic" },
  { id: "PS-7729", date: "2026-08-02 15:41", product: "Vitamin D3 1000 IU", batch: "VD3-2404-P", barcode: "8907777333222", manufacturer: "Not enrolled", expiry: "—", supplier: "Riverbend Wholesale", status: "unverifiable" },
  { id: "PS-7725", date: "2026-08-02 09:18", product: "Paracetamol 1 g", batch: "PCM-2205-B", barcode: "8901111222333", manufacturer: "WISSEN Pharma Works", expiry: "2026-05-10", supplier: "WISSEN Logistics", status: "expired" },
];

/* ---------- Healthcare Professional ---------- */

export const HCP = {
  name: "Dr Aisha Rahman",
  specialty: "Cardiology",
  facility: "Northside Hospital",
  ward: "Ward 4B — Cardiac Care",
  verifiedToday: 34,
  openRecalls: 3,
  patientsChecked: 21,
};

export type PatientCheck = {
  id: string;
  patient: string;
  caseRef: string;
  medication: string;
  batch: string;
  status: VerdictStatus;
  checkedAt: string;
};

export const PATIENT_CHECKS: PatientCheck[] = [
  { id: "PC-5521", patient: "J. Whitfield", caseRef: "CASE-4471", medication: "Atorvastatin 20 mg", batch: "ATV-2312-K", status: "counterfeit", checkedAt: "2026-08-04 08:55" },
  { id: "PC-5518", patient: "M. Okafor", caseRef: "CASE-4468", medication: "Amoxicillin 500 mg", batch: "AMX-2401-A", status: "authentic", checkedAt: "2026-08-04 08:20" },
  { id: "PC-5514", patient: "S. Novak", caseRef: "CASE-4460", medication: "Metformin 850 mg", batch: "MET-2309-C", status: "recalled", checkedAt: "2026-08-03 17:02" },
  { id: "PC-5509", patient: "R. Chandra", caseRef: "CASE-4455", medication: "Ibuprofen 400 mg", batch: "IBU-2402-D", status: "authentic", checkedAt: "2026-08-03 12:41" },
  { id: "PC-5503", patient: "T. Bianchi", caseRef: "CASE-4449", medication: "Vitamin D3 1000 IU", batch: "VD3-2404-P", status: "unverifiable", checkedAt: "2026-08-02 15:12" },
];

export type RecallAlert = {
  id: string;
  medication: string;
  manufacturer: string;
  reason: string;
  date: string;
  regions: string;
  specialty: string;
};

export const RECALL_ALERTS: RecallAlert[] = [
  { id: "RC-2201", medication: "Metformin 850 mg (MET-2309-C)", manufacturer: "WISSEN Pharma Works", reason: "Packaging integrity failure — seals compromised in transit.", date: "2026-01-30", regions: "QLD, NSW, VIC", specialty: "Endocrinology" },
  { id: "RC-2198", medication: "Atorvastatin 20 mg (ATV-2312-K)", manufacturer: "Unregistered source", reason: "Cloned serials detected; counterfeit product in circulation.", date: "2026-08-02", regions: "Greater Brisbane, QLD", specialty: "Cardiology" },
  { id: "RC-2190", medication: "Azithromycin 250 mg (AZI-2403-F)", manufacturer: "WISSEN Pharma Works", reason: "Out-of-specification dissolution result in stability testing.", date: "2026-07-19", regions: "QLD", specialty: "Infectious Disease" },
  { id: "RC-2184", medication: "Paracetamol 1 g (PCM-2205-B)", manufacturer: "WISSEN Pharma Works", reason: "Mislabelled expiry date on secondary carton.", date: "2026-06-28", regions: "National", specialty: "General Medicine" },
];

/* ---------- Pharmaceutical Company Representative ---------- */

export const COMPANY = {
  name: "WISSEN Pharma Works",
  rep: "Amara Osei",
  tagline: "Registered manufacturer · Licence AU-MFG-4417",
  productsRegistered: 18,
  activeBatches: 32,
  flaggedBatches: 2,
  eventsToday: 47,
};

export type Product = {
  id: string;
  name: string;
  category: string;
  ingredient: string;
  status: "Active" | "Suspended" | "Under review";
  description: string;
  approvalNo: string;
};

export const PRODUCTS: Product[] = [
  { id: "PRD-001", name: "Amoxicillin 500 mg", category: "Antibiotic", ingredient: "Amoxicillin trihydrate", status: "Active", description: "Broad-spectrum penicillin capsules for bacterial infections.", approvalNo: "AU-REG-118742" },
  { id: "PRD-002", name: "Metformin 850 mg", category: "Antidiabetic", ingredient: "Metformin hydrochloride", status: "Under review", description: "First-line oral therapy for type 2 diabetes.", approvalNo: "AU-REG-118801" },
  { id: "PRD-003", name: "Ibuprofen 400 mg", category: "Analgesic", ingredient: "Ibuprofen", status: "Active", description: "NSAID tablets for pain, fever and inflammation.", approvalNo: "AU-REG-119003" },
  { id: "PRD-004", name: "Azithromycin 250 mg", category: "Antibiotic", ingredient: "Azithromycin dihydrate", status: "Active", description: "Macrolide antibiotic for respiratory tract infections.", approvalNo: "AU-REG-119288" },
  { id: "PRD-005", name: "Paracetamol 1 g", category: "Analgesic", ingredient: "Paracetamol", status: "Suspended", description: "Legacy 1 g presentation, superseded by 500 mg line.", approvalNo: "AU-REG-114550" },
];

export type PharmaBatch = {
  id: string;
  product: string;
  manufactured: string;
  expiry: string;
  status: "Active" | "Expired" | "Flagged" | "Recalled";
  barcode: string;
  warehouse: string;
  quantity: number;
  chainStatus: "Verified" | "Pending" | "Failed";
  reports: number;
};

export const PHARMA_BATCHES: PharmaBatch[] = [
  { id: "AMX-2401-A", product: "Amoxicillin 500 mg", manufactured: "2026-01-14", expiry: "2028-01-13", status: "Active", barcode: "8901234567890", warehouse: "Northgate WH-1", quantity: 24000, chainStatus: "Verified", reports: 0 },
  { id: "IBU-2402-D", product: "Ibuprofen 400 mg", manufactured: "2026-02-01", expiry: "2028-01-31", status: "Active", barcode: "8903334445556", warehouse: "Northgate WH-2", quantity: 18500, chainStatus: "Verified", reports: 1 },
  { id: "ATV-2312-K", product: "Atorvastatin 20 mg", manufactured: "2025-12-02", expiry: "2027-12-01", status: "Flagged", barcode: "8909999000111", warehouse: "Southbank WH-3", quantity: 12200, chainStatus: "Failed", reports: 7 },
  { id: "MET-2309-C", product: "Metformin 850 mg", manufactured: "2025-09-08", expiry: "2027-09-07", status: "Recalled", barcode: "8905550123456", warehouse: "Northgate WH-1", quantity: 40000, chainStatus: "Verified", reports: 4 },
  { id: "PCM-2205-B", product: "Paracetamol 1 g", manufactured: "2024-05-11", expiry: "2026-05-10", status: "Expired", barcode: "8901111222333", warehouse: "Southbank WH-3", quantity: 15100, chainStatus: "Pending", reports: 0 },
];

export type SupplyEvent = {
  id: string;
  stage: "Manufacture" | "Warehouse" | "Distribution" | "Pharmacy" | "Consumer";
  type: string;
  location: string;
  timestamp: string;
  notes: string;
  hash: string;
};

export const SUPPLY_EVENTS: Record<string, SupplyEvent[]> = {
  "AMX-2401-A": [
    { id: "EV-8801", stage: "Manufacture", type: "Produced", location: "Northgate Plant, Brisbane QLD", timestamp: "2026-01-14 09:12", notes: "24,000 units minted with unique serials.", hash: "0x9ac4f2…21f8" },
    { id: "EV-8804", stage: "Warehouse", type: "Received", location: "Northgate WH-1", timestamp: "2026-01-15 13:02", notes: "QA release certificate attached.", hash: "0x3f4a17…9c02" },
    { id: "EV-8809", stage: "Distribution", type: "Shipped", location: "WISSEN Logistics, Hub 4", timestamp: "2026-01-19 14:40", notes: "Cold-chain not required. Seal 4471 intact.", hash: "0x51de88…8b02" },
    { id: "EV-8815", stage: "Pharmacy", type: "Received", location: "Greenfield Pharmacy, Brisbane", timestamp: "2026-01-23 08:05", notes: "4,800 units checked in, all serials matched.", hash: "0x77aa03…c410" },
    { id: "EV-8822", stage: "Consumer", type: "Dispensed", location: "Greenfield Pharmacy counter", timestamp: "2026-02-03 09:14", notes: "Verified authentic at point of sale.", hash: "0xb6c1d9…4e77" },
  ],
  "IBU-2402-D": [
    { id: "EV-8901", stage: "Manufacture", type: "Produced", location: "Northgate Plant, Brisbane QLD", timestamp: "2026-02-01 07:30", notes: "18,500 units minted.", hash: "0x1d77ba…3301" },
    { id: "EV-8905", stage: "Warehouse", type: "Inspected", location: "Northgate WH-2", timestamp: "2026-02-02 11:15", notes: "Random sample inspection passed.", hash: "0x8e20cc…7742" },
    { id: "EV-8910", stage: "Distribution", type: "Shipped", location: "WISSEN Logistics, Hub 2", timestamp: "2026-02-03 06:48", notes: "En route to Northside Hospital.", hash: "0x44b901…af18" },
  ],
  "ATV-2312-K": [
    { id: "EV-8710", stage: "Manufacture", type: "Produced", location: "Southbank Plant, Brisbane QLD", timestamp: "2025-12-02 10:05", notes: "12,200 units minted.", hash: "0x2ff561…0a93" },
    { id: "EV-8718", stage: "Warehouse", type: "Received", location: "Southbank WH-3", timestamp: "2025-12-03 09:41", notes: "Stored in bay B12.", hash: "0x70cd4e…5b26" },
    { id: "EV-8740", stage: "Pharmacy", type: "Flagged", location: "Greenfield Pharmacy, Brisbane", timestamp: "2026-02-02 11:31", notes: "Cloned serials detected on retail packs.", hash: "0xcc19af…6d55" },
  ],
};

export type FlaggedBatchAlert = {
  id: string;
  batch: string;
  product: string;
  flaggedBy: string;
  role: string;
  location: string;
  date: string;
  severity: "Low" | "Medium" | "High";
  description: string;
};

export const FLAGGED_BATCH_ALERTS: FlaggedBatchAlert[] = [
  { id: "FB-2201", batch: "ATV-2312-K", product: "Atorvastatin 20 mg", flaggedBy: "Lena Fischer", role: "Pharmacist", location: "Greenfield Pharmacy, Brisbane QLD", date: "2026-08-02", severity: "High", description: "14 packs presented with duplicate serial numbers and a mismatched holographic seal. Stock quarantined on site." },
  { id: "FB-2196", batch: "MET-2309-C", product: "Metformin 850 mg", flaggedBy: "Tomas Silva", role: "Regulator", location: "National Medicines Authority, Sydney NSW", date: "2026-07-28", severity: "High", description: "Recalled batch still circulating in Gold Coast retail outlets three weeks after recall notice." },
  { id: "FB-2188", batch: "IBU-2402-D", product: "Ibuprofen 400 mg", flaggedBy: "Dr Aisha Rahman", role: "Healthcare Professional", location: "Northside Hospital, Ward 4B", date: "2026-07-19", severity: "Medium", description: "Carton print quality inconsistent with prior deliveries; serials verified authentic on the ledger." },
];

/* ---------- Regulatory Officer / Agency ---------- */

export const REGULATOR = {
  name: "Tomas Silva",
  agency: "National Medicines Authority",
  title: "Senior Regulatory Officer · Enforcement Division",
  flagsThisMonth: 47,
  openInvestigations: 12,
  alertsIssued: 8,
  reportsGenerated: 5,
};

export type IncidentStatus = "Open" | "Under investigation" | "Resolved" | "Escalated";

export type Incident = {
  id: string;
  medication: string;
  batch: string;
  flaggedBy: string;
  flaggedByRole: string;
  location: string;
  date: string;
  severity: "Low" | "Medium" | "High";
  status: IncidentStatus;
  description: string;
  chain: { stage: string; actor: string; timestamp: string; hash: string }[];
  companyResponse: string | null;
};

export const INCIDENTS: Incident[] = [
  {
    id: "FLG-7891",
    medication: "Atorvastatin 20 mg",
    batch: "ATV-2312-K",
    flaggedBy: "Lena Fischer",
    flaggedByRole: "Pharmacist",
    location: "Greenfield Pharmacy, Brisbane QLD",
    date: "2026-08-02",
    severity: "High",
    status: "Under investigation",
    description:
      "14 packs presented with duplicate serial numbers and a mismatched holographic seal. Stock quarantined on site pending agency inspection.",
    chain: [
      { stage: "Manufacture", actor: "Southbank Plant, Brisbane QLD", timestamp: "2025-12-02 10:05", hash: "0x2ff561…0a93" },
      { stage: "Warehouse", actor: "Southbank WH-3", timestamp: "2025-12-03 09:41", hash: "0x70cd4e…5b26" },
      { stage: "Pharmacy", actor: "Greenfield Pharmacy", timestamp: "2026-08-02 11:31", hash: "0xcc19af…6d55" },
    ],
    companyResponse:
      "WISSEN Pharma Works confirms serials 4471–4485 were never minted on the ledger. Product is not ours; counterfeit packaging suspected from a secondary market source.",
  },
  {
    id: "FLG-7884",
    medication: "Metformin 850 mg",
    batch: "MET-2309-C",
    flaggedBy: "Dev Patel",
    flaggedByRole: "Distributor",
    location: "WISSEN Logistics Hub 4, Gold Coast QLD",
    date: "2026-07-28",
    severity: "High",
    status: "Escalated",
    description:
      "Recalled batch still circulating in Gold Coast retail outlets three weeks after the recall notice was issued.",
    chain: [
      { stage: "Manufacture", actor: "Northgate Plant, Brisbane QLD", timestamp: "2025-09-08 07:55", hash: "0x2b10c4…6d3c" },
      { stage: "Recall", actor: "National Medicines Authority", timestamp: "2026-01-30 16:20", hash: "0xdd4177…9a77" },
      { stage: "Retail scan", actor: "Coastline Chemist, Southport", timestamp: "2026-07-28 14:12", hash: "0x81ba22…7c19" },
    ],
    companyResponse:
      "Recall notices were distributed to all 214 registered outlets on 2026-01-30. Reconciliation of returned stock is 82% complete; outstanding units are being traced.",
  },
  {
    id: "FLG-7872",
    medication: "Vitamin D3 1000 IU",
    batch: "VD3-2404-P",
    flaggedBy: "Maya Chen",
    flaggedByRole: "Consumer",
    location: "Cairns, QLD",
    date: "2026-07-21",
    severity: "Medium",
    status: "Open",
    description:
      "Barcode returned no ledger record. Packaging print quality poor and no manufacturer address printed on the carton.",
    chain: [{ stage: "Scan attempt", actor: "Consumer portal", timestamp: "2026-07-21 12:03", hash: "—" }],
    companyResponse: null,
  },
  {
    id: "FLG-7860",
    medication: "Ibuprofen 400 mg",
    batch: "IBU-2402-D",
    flaggedBy: "Dr Aisha Rahman",
    flaggedByRole: "Healthcare Professional",
    location: "Northside Hospital, Ward 4B",
    date: "2026-07-19",
    severity: "Low",
    status: "Resolved",
    description:
      "Carton print quality inconsistent with prior deliveries; all serials subsequently verified authentic on the ledger.",
    chain: [
      { stage: "Manufacture", actor: "Northgate Plant, Brisbane QLD", timestamp: "2026-02-01 07:30", hash: "0x1d77ba…3301" },
      { stage: "Distribution", actor: "WISSEN Logistics, Hub 2", timestamp: "2026-02-03 06:48", hash: "0x44b901…af18" },
    ],
    companyResponse:
      "Carton supplier changed in February 2026. Print variance confirmed cosmetic; product integrity unaffected. No action required.",
  },
  {
    id: "FLG-7851",
    medication: "Amoxicillin 500 mg",
    batch: "AMX-2401-A",
    flaggedBy: "Jordan Blake",
    flaggedByRole: "Pharmacist",
    location: "Riverbend Chemist, Perth WA",
    date: "2026-07-11",
    severity: "Medium",
    status: "Open",
    description:
      "Two packs scanned as already dispensed at another outlet, suggesting serial reuse in the western distribution corridor.",
    chain: [
      { stage: "Manufacture", actor: "Northgate Plant, Brisbane QLD", timestamp: "2026-01-14 09:12", hash: "0x9ac4f2…21f8" },
      { stage: "Pharmacy", actor: "Riverbend Chemist, Perth WA", timestamp: "2026-07-11 10:22", hash: "0x5a70e1…b338" },
    ],
    companyResponse: null,
  },
];

export type PublicAlert = {
  id: string;
  medication: string;
  region: string;
  severity: "Low" | "Medium" | "High";
  message: string;
  issued: string;
  expires: string;
  active: boolean;
};

export const PUBLIC_ALERTS: PublicAlert[] = [
  { id: "PA-9012", medication: "Atorvastatin 20 mg", region: "Greater Brisbane, QLD", severity: "High", message: "Counterfeit packs with cloned serials confirmed in retail circulation. Do not dispense or consume.", issued: "2026-08-02", expires: "2026-09-02", active: true },
  { id: "PA-9008", medication: "Metformin 850 mg", region: "Gold Coast, QLD", severity: "High", message: "Recalled batch MET-2309-C remains in circulation. Quarantine on sight and report to the authority.", issued: "2026-07-28", expires: "2026-08-28", active: true },
  { id: "PA-9001", medication: "Azithromycin 250 mg", region: "Ipswich, QLD", severity: "Low", message: "Single unverifiable pack reported. Pharmacists asked to verify serials before dispensing.", issued: "2026-07-19", expires: "2026-08-19", active: true },
  { id: "PA-8987", medication: "Paracetamol 1 g", region: "National", severity: "Medium", message: "Mislabelled expiry dates on secondary cartons of batch PCM-2205-B.", issued: "2026-06-28", expires: "2026-07-28", active: false },
];

export type ComplianceReport = {
  id: string;
  date: string;
  region: string;
  totalFlags: number;
  confirmed: number;
  period: string;
};

export const COMPLIANCE_REPORTS: ComplianceReport[] = [
  { id: "RPT-2026-07", date: "2026-08-01", region: "Queensland", totalFlags: 47, confirmed: 19, period: "Jul 2026" },
  { id: "RPT-2026-06", date: "2026-07-01", region: "Queensland", totalFlags: 38, confirmed: 14, period: "Jun 2026" },
  { id: "RPT-2026-Q2", date: "2026-07-03", region: "National", totalFlags: 164, confirmed: 61, period: "Q2 2026" },
  { id: "RPT-2026-05", date: "2026-06-01", region: "New South Wales", totalFlags: 29, confirmed: 8, period: "May 2026" },
];

export const REGIONS = [
  "National",
  "Queensland",
  "New South Wales",
  "Victoria",
  "Western Australia",
  "Greater Brisbane, QLD",
  "Gold Coast, QLD",
];

/* ---------- System Administrator ---------- */

export const ADMIN = {
  name: "Priya Raman",
  org: "WISSEN Group",
  title: "System Administrator · Platform Operations",
};

export type SystemHealth = {
  label: string;
  state: "Operational" | "Degraded" | "Down";
  detail: string;
};

export const SYSTEM_HEALTH: SystemHealth[] = [
  { label: "API status", state: "Operational", detail: "99.98% uptime · 128 ms median response" },
  { label: "Blockchain connection", state: "Operational", detail: "Node synced · block 8,412,097" },
  { label: "Database", state: "Operational", detail: "Primary healthy · replica lag 0.4 s" },
];

export const OFFLINE_QUEUE = {
  pending: 14,
  oldest: "2026-08-04 05:12",
  lastSync: "2026-08-04 07:21",
};

export const BLOCKCHAIN_STATUS = {
  network: "MedAuth Ledger (permissioned)",
  lastSync: "2026-08-04 07:21",
  blockHeight: "8,412,097",
  peers: 6,
  latency: "212 ms",
};

export const API_GATEWAY = {
  region: "ap-southeast-2",
  requests24h: "184,209",
  errorRate: "0.12%",
  p95: "310 ms",
};

export const ROLE_USER_COUNTS: { role: string; count: number }[] = [
  { role: "Consumer", count: 18420 },
  { role: "Pharmacist", count: 642 },
  { role: "Healthcare Professional", count: 388 },
  { role: "Pharmaceutical Company", count: 27 },
  { role: "Regulatory Officer", count: 14 },
  { role: "Administrator", count: 5 },
];

export const ADMIN_ROLE_OPTIONS = [
  "Consumer",
  "Pharmacist",
  "Healthcare Professional",
  "Pharmaceutical Company",
  "Regulatory Officer",
  "Administrator",
];

export type SystemAlert = {
  id: string;
  message: string;
  severity: "Low" | "Medium" | "High";
  timestamp: string;
};

export const SYSTEM_ALERTS: SystemAlert[] = [
  { id: "SYS-4410", message: "Offline sync queue exceeded 10 pending items for over 2 hours.", severity: "Medium", timestamp: "2026-08-04 06:58" },
  { id: "SYS-4408", message: "Three failed sign-in attempts for jordan.blake@riverbend.com.", severity: "Low", timestamp: "2026-08-04 05:40" },
  { id: "SYS-4402", message: "Ledger peer node 4 disconnected and re-joined automatically.", severity: "Low", timestamp: "2026-08-03 22:14" },
];

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  org: string;
  region: string;
  state: "Active" | "Pending" | "Suspended" | "Inactive";
  registered: string;
  lastLogin: string;
};

export const ADMIN_USERS: AdminUser[] = [
  { id: "USR-1001", name: "Amara Osei", email: "amara.osei@wissen.com", role: "Pharmaceutical Company", org: "WISSEN Pharma Works", region: "Greater Brisbane, QLD", state: "Active", registered: "2025-04-11", lastLogin: "2026-08-04 06:12" },
  { id: "USR-1002", name: "Dev Patel", email: "dev.patel@wissen.com", role: "Pharmaceutical Company", org: "WISSEN Pharma Works", region: "Sydney, NSW", state: "Active", registered: "2025-05-02", lastLogin: "2026-08-03 17:48" },
  { id: "USR-1003", name: "Lena Fischer", email: "lena@greenfieldrx.com", role: "Pharmacist", org: "Greenfield Pharmacy", region: "Gold Coast, QLD", state: "Active", registered: "2025-06-19", lastLogin: "2026-08-04 06:48" },
  { id: "USR-1004", name: "Dr Aisha Rahman", email: "a.rahman@northside.health", role: "Healthcare Professional", org: "Northside Health", region: "Melbourne, VIC", state: "Active", registered: "2025-08-27", lastLogin: "2026-08-03 16:44" },
  { id: "USR-1005", name: "Tomas Silva", email: "t.silva@nma.gov", role: "Regulatory Officer", org: "National Medicines Authority", region: "Canberra, ACT", state: "Active", registered: "2025-09-14", lastLogin: "2026-08-04 07:05" },
  { id: "USR-1006", name: "Priya Raman", email: "priya.raman@wissen.com", role: "Administrator", org: "WISSEN Group", region: "Greater Brisbane, QLD", state: "Active", registered: "2025-01-08", lastLogin: "2026-08-04 07:22" },
  { id: "USR-1007", name: "Jordan Blake", email: "jordan.blake@riverbend.com", role: "Pharmacist", org: "Riverbend Pharmacy", region: "Perth, WA", state: "Pending", registered: "2026-07-30", lastLogin: "2026-08-04 05:40" },
  { id: "USR-1008", name: "Marcus Hale", email: "marcus.hale@mail.com", role: "Consumer", org: "—", region: "Adelaide, SA", state: "Suspended", registered: "2026-02-03", lastLogin: "2026-06-21 11:03" },
];

export const ROLE_PERMISSIONS: {
  role: string;
  scan: string;
  flag: string;
  manage: string;
  reports: string;
  admin: string;
}[] = [
  { role: "Consumer", scan: "Scan & verify packs", flag: "Submit flags", manage: "Own history only", reports: "None", admin: "None" },
  { role: "Pharmacist", scan: "Scan & verify packs", flag: "Submit flags with evidence", manage: "Pharmacy inventory", reports: "Regional alerts", admin: "None" },
  { role: "Healthcare Professional", scan: "Scan with patient reference", flag: "Submit clinical flags", manage: "Patient check log", reports: "Professional reports", admin: "None" },
  { role: "Pharmaceutical Company", scan: "Verify own products", flag: "Respond to flags", manage: "Products, batches, supply events", reports: "Batch analytics", admin: "None" },
  { role: "Regulatory Officer", scan: "Verify any pack", flag: "Investigate & escalate", manage: "Incidents & public alerts", reports: "Compliance reports", admin: "Deactivate accounts" },
  { role: "Administrator", scan: "Verify any pack", flag: "View all flags", manage: "All records", reports: "All reports", admin: "Full user, role & system control" },
];

export const PERMISSION_ACTIONS = [
  "Verify medication",
  "Report suspicious pack",
  "View verification history",
  "Manage products & batches",
  "Investigate incidents",
  "Issue public alerts",
  "Generate compliance reports",
  "Manage users & roles",
  "Access system settings",
] as const;

export type PermissionAction = (typeof PERMISSION_ACTIONS)[number];

export const PERMISSION_MATRIX: { role: string; allowed: PermissionAction[] }[] = [
  { role: "Consumer", allowed: ["Verify medication", "Report suspicious pack", "View verification history"] },
  { role: "Pharmacist", allowed: ["Verify medication", "Report suspicious pack", "View verification history"] },
  {
    role: "Healthcare Professional",
    allowed: ["Verify medication", "Report suspicious pack", "View verification history", "Generate compliance reports"],
  },
  {
    role: "Pharmaceutical Company",
    allowed: ["Verify medication", "View verification history", "Manage products & batches", "Generate compliance reports"],
  },
  {
    role: "Regulatory Officer",
    allowed: [
      "Verify medication",
      "Report suspicious pack",
      "View verification history",
      "Investigate incidents",
      "Issue public alerts",
      "Generate compliance reports",
    ],
  },
  { role: "Administrator", allowed: [...PERMISSION_ACTIONS] },
];

export type IntegrationMonitor = {
  name: string;
  type: string;
  state: "Operational" | "Degraded" | "Down";
  lastCheck: string;
  latency: string;
  uptime: string;
};

export const INTEGRATION_MONITORS: IntegrationMonitor[] = [
  { name: "MedAuth API Gateway", type: "REST API", state: "Operational", lastCheck: "2026-08-04 07:24", latency: "128 ms", uptime: "99.98%" },
  { name: "MedAuth Ledger (permissioned)", type: "Blockchain", state: "Operational", lastCheck: "2026-08-04 07:21", latency: "212 ms", uptime: "99.91%" },
  { name: "Primary PostgreSQL cluster", type: "Database", state: "Operational", lastCheck: "2026-08-04 07:25", latency: "8 ms", uptime: "99.99%" },
  { name: "Offline sync worker", type: "Queue", state: "Degraded", lastCheck: "2026-08-04 07:20", latency: "1.4 s", uptime: "98.72%" },
  { name: "National Medicines Authority feed", type: "Partner API", state: "Operational", lastCheck: "2026-08-04 07:10", latency: "486 ms", uptime: "99.40%" },
  { name: "Notification service (email/SMS)", type: "Messaging", state: "Operational", lastCheck: "2026-08-04 07:23", latency: "94 ms", uptime: "99.95%" },
];

export type AuditEntry = {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  actionType: "Authentication" | "User management" | "Ledger" | "Data export" | "System";
  ip: string;
};

export const AUDIT_LOG: AuditEntry[] = [
  { id: "AUD-88210", timestamp: "2026-08-04 07:22", user: "priya.raman@wissen.com", action: "Forced offline sync queue flush", actionType: "System", ip: "203.0.113.24" },
  { id: "AUD-88209", timestamp: "2026-08-04 07:05", user: "t.silva@nma.gov", action: "Issued public alert PA-3021 (Queensland)", actionType: "System", ip: "198.51.100.9" },
  { id: "AUD-88207", timestamp: "2026-08-04 06:48", user: "lena@greenfieldrx.com", action: "Submitted counterfeit flag FLG-7891", actionType: "Ledger", ip: "203.0.113.77" },
  { id: "AUD-88203", timestamp: "2026-08-04 06:12", user: "amara.osei@wissen.com", action: "Registered batch AMX-2408-B on ledger", actionType: "Ledger", ip: "192.0.2.41" },
  { id: "AUD-88198", timestamp: "2026-08-04 05:40", user: "jordan.blake@riverbend.com", action: "Failed sign-in attempt (3rd)", actionType: "Authentication", ip: "203.0.113.150" },
  { id: "AUD-88190", timestamp: "2026-08-03 22:31", user: "priya.raman@wissen.com", action: "Changed role for USR-1008 to Consumer", actionType: "User management", ip: "203.0.113.24" },
  { id: "AUD-88185", timestamp: "2026-08-03 19:02", user: "t.silva@nma.gov", action: "Exported compliance report RPT-2026-07", actionType: "Data export", ip: "198.51.100.9" },
  { id: "AUD-88180", timestamp: "2026-08-03 16:44", user: "a.rahman@northside.health", action: "Signed in from new device", actionType: "Authentication", ip: "203.0.113.203" },
];

/* ---------- Shared: notifications & profile ---------- */

export type NotificationKind = "counterfeit" | "flag" | "sync" | "system";

export type AppNotification = {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
};

export const NOTIFICATIONS: AppNotification[] = [
  { id: "NT-9012", kind: "counterfeit", title: "Counterfeit alert — Atorvastatin 20 mg", body: "Batch ATV-2312-K confirmed counterfeit in Brisbane North, QLD.", timestamp: "2026-08-04 07:14", read: false },
  { id: "NT-9008", kind: "flag", title: "Flag FLG-7891 moved to Under investigation", body: "The National Medicines Authority has opened an investigation into your report.", timestamp: "2026-08-04 06:52", read: false },
  { id: "NT-9004", kind: "sync", title: "Offline scans synced", body: "6 offline verifications were written to the ledger successfully.", timestamp: "2026-08-04 05:30", read: false },
  { id: "NT-8996", kind: "counterfeit", title: "Recall notice — Metformin 850 mg", body: "Batch MET-2309-C recalled for packaging integrity. Quarantine remaining stock.", timestamp: "2026-08-03 18:05", read: true },
  { id: "NT-8990", kind: "flag", title: "Response received from WISSEN Pharma Works", body: "The manufacturer submitted a response to flag FB-2201.", timestamp: "2026-08-03 14:22", read: true },
  { id: "NT-8984", kind: "sync", title: "Ledger sync confirmed", body: "All local records match ledger block 8,411,802.", timestamp: "2026-08-02 21:47", read: true },
];

export type Profile = {
  name: string;
  email: string;
  region: string;
};

export const PROFILE_BY_ROLE: Record<RoleId, Profile> = {
  manufacturer: { name: "Amara Osei", email: "amara.osei@wissen.com", region: "Queensland" },
  distributor: { name: "Dev Patel", email: "dev.patel@wissen.com", region: "Queensland" },
  pharmacy: { name: "Lena Fischer", email: "lena@greenfieldrx.com", region: "Greater Brisbane, QLD" },
  hcp: { name: "Dr Aisha Rahman", email: "a.rahman@northside.health", region: "Greater Brisbane, QLD" },
  consumer: { name: "Marcus Hale", email: "marcus.hale@mail.com", region: "Gold Coast, QLD" },
  regulator: { name: "Tomas Silva", email: "t.silva@nma.gov", region: "National" },
  admin: { name: "Priya Raman", email: "priya.raman@wissen.com", region: "National" },
};
