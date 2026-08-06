import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Boxes, Package, Plus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PharmaBatchesPanel } from "@/components/pharma-batches";
import { StatusBadge, toneForState } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { COMPANY, PHARMA_BATCHES, PRODUCTS, type Product } from "@/lib/medauth";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Product & Batch Management — MedAuth" },
      {
        name: "description",
        content:
          "Register and manage pharmaceutical products and production batches, with blockchain minting status and flagged batch alerts.",
      },
      { property: "og:title", content: "Product & Batch Management — MedAuth" },
      {
        property: "og:description",
        content: "Manage registered products and production batches on the MedAuth ledger.",
      },
    ],
  }),
  component: ProductsPage,
});

const CATEGORIES = [
  "Antibiotic",
  "Analgesic",
  "Antidiabetic",
  "Cardiovascular",
  "Respiratory",
  "Vitamin & supplement",
];

const batchCount = (name: string) => PHARMA_BATCHES.filter((b) => b.product === name).length;

function ProductsPage() {
  return (
    <AppShell
      title="Product & batch management"
      subtitle={`${COMPANY.name} · registered catalogue and production batches`}
    >
      <Tabs defaultValue="products">
        <TabsList className="w-full">
          <TabsTrigger value="products" className="flex-1 gap-2">
            <Package className="size-4" /> Products
          </TabsTrigger>
          <TabsTrigger value="batches" className="flex-1 gap-2">
            <Boxes className="size-4" /> Batches
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="mt-6">
          <ProductsPanel />
        </TabsContent>
        <TabsContent value="batches" className="mt-6">
          <PharmaBatchesPanel />
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}

function ProductsPanel() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [addOpen, setAddOpen] = useState(false);
  const [viewing, setViewing] = useState<Product | null>(null);

  function addProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Product = {
      id: `PRD-${String(products.length + 1).padStart(3, "0")}`,
      name: String(data.get("name") ?? ""),
      category: String(data.get("category") ?? ""),
      ingredient: String(data.get("ingredient") ?? ""),
      status: "Under review",
      description: String(data.get("description") ?? ""),
      approvalNo: String(data.get("approvalNo") ?? ""),
    };
    setProducts((p) => [next, ...p]);
    setAddOpen(false);
    toast.success(`${next.name} registered`, {
      description: `${next.id} submitted for ledger review.`,
    });
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl shadow-card">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base">Registered products ({products.length})</CardTitle>
          <Button size="sm" onClick={() => setAddOpen(true)}>
            <Plus className="size-4" /> Add new product
          </Button>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Active ingredient</TableHead>
                <TableHead className="text-right">Registered batches</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-mono text-xs">{p.id}</TableCell>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell className="text-muted-foreground">{p.category}</TableCell>
                  <TableCell className="text-muted-foreground">{p.ingredient}</TableCell>
                  <TableCell className="text-right tabular-nums">{batchCount(p.name)}</TableCell>
                  <TableCell>
                    <StatusBadge tone={toneForState(p.status)}>{p.status}</StatusBadge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => setViewing(p)}>
                        View
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          toast("Edit product", {
                            description: `${p.id} opened in the editor (prototype).`,
                          })
                        }
                      >
                        Edit
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add new product</DialogTitle>
            <DialogDescription>
              New products enter ledger review before batches can be minted.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={addProduct} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Product name</Label>
              <Input id="name" name="name" required placeholder="e.g. Amoxicillin 500 mg" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                name="category"
                className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ingredient">Active ingredient</Label>
              <Input
                id="ingredient"
                name="ingredient"
                required
                placeholder="Amoxicillin trihydrate"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                rows={3}
                placeholder="Short clinical description"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="approvalNo">Regulatory approval number</Label>
              <Input id="approvalNo" name="approvalNo" required placeholder="AU-REG-120001" />
            </div>
            <DialogFooter className="gap-2 sm:gap-2">
              <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Register product</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewing} onOpenChange={(o) => !o && setViewing(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{viewing?.name}</DialogTitle>
            <DialogDescription>{viewing?.id}</DialogDescription>
          </DialogHeader>
          <dl className="space-y-3 text-sm">
            <Row label="Category" value={viewing?.category} />
            <Row label="Active ingredient" value={viewing?.ingredient} />
            <Row label="Manufacturer" value={COMPANY.name} />
            <Row label="Approval number" value={viewing?.approvalNo} />
            <Row
              label="Registered batches"
              value={viewing ? String(batchCount(viewing.name)) : undefined}
            />
            <Row label="Status" value={viewing?.status} />
            <div>
              <dt className="text-muted-foreground">Description</dt>
              <dd className="mt-1 text-foreground">{viewing?.description}</dd>
            </div>
          </dl>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Row({ label, value }: { label: string; value?: string | undefined }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium text-foreground">{value}</dd>
    </div>
  );
}
