import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useRole } from "@/lib/use-role";
import {
  CONSUMER_SCANS,
  PHARMACY_SCANS,
  VERDICT_META,
  type ConsumerScan,
  type PharmacyScan,
} from "@/lib/medauth";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Verification History — MedAuth" },
      {
        name: "description",
        content:
          "Browse, filter and search every medication pack you have verified with MedAuth, with its batch and result.",
      },
      { property: "og:title", content: "Verification History — MedAuth" },
      {
        property: "og:description",
        content: "Your personal log of medication authenticity checks.",
      },
    ],
  }),
  component: HistoryPage,
});

const FILTERS = ["All", "Authentic", "Counterfeit", "Unverifiable"] as const;

function HistoryPage() {
  const { roleId } = useRole();
  const pharmacist = roleId === "pharmacy" || roleId === "hcp";
  const source: Array<ConsumerScan | PharmacyScan> = pharmacist
    ? PHARMACY_SCANS
    : CONSUMER_SCANS;
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return source.filter((s) => {
      const matchFilter =
        filter === "All" ||
        (filter === "Authentic" && s.status === "authentic") ||
        (filter === "Counterfeit" && s.status === "counterfeit") ||
        (filter === "Unverifiable" &&
          (s.status === "unverifiable" || s.status === "recalled" || s.status === "expired"));
      const matchQuery =
        !q ||
        s.product.toLowerCase().includes(q) ||
        s.batch.toLowerCase().includes(q) ||
        s.barcode.includes(q);
      return matchFilter && matchQuery;
    });
  }, [filter, query, source]);

  return (
    <AppShell
      title={pharmacist ? "Scan history" : "Verification history"}
      subtitle={
        pharmacist
          ? "Every pack scanned at your pharmacy, with full batch data."
          : "Every pack you have checked with MedAuth."
      }
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader className="gap-4">
          <CardTitle className="text-base">My verifications</CardTitle>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-1.5">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={
                    f === filter
                      ? "rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                      : "rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary hover:text-primary"
                  }
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="relative ml-auto w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                maxLength={60}
                placeholder="Search medication or batch"
                className="pl-9"
                aria-label="Search verification history"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Medication</TableHead>
                <TableHead>Batch</TableHead>
                {pharmacist ? (
                  <>
                    <TableHead>Manufacturer</TableHead>
                    <TableHead>Expiry</TableHead>
                    <TableHead>Supplier</TableHead>
                  </>
                ) : null}
                <TableHead>Result</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{s.date}</TableCell>
                  <TableCell className="font-medium">{s.product}</TableCell>
                  <TableCell className="font-mono text-xs">{s.batch}</TableCell>
                  {"manufacturer" in s ? (
                    <>
                      <TableCell className="text-muted-foreground">{s.manufacturer}</TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground">{s.expiry}</TableCell>
                      <TableCell className="text-muted-foreground">{s.supplier}</TableCell>
                    </>
                  ) : null}
                  <TableCell>
                    <StatusBadge tone={VERDICT_META[s.status].tone}>
                      {VERDICT_META[s.status].label}
                    </StatusBadge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="ghost" size="sm">
                      <Link to="/verify">Re-verify</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={pharmacist ? 8 : 5} className="py-10 text-center text-muted-foreground">
                    No verifications match your filters.
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}
