import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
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
import { COMPANY, PRODUCTS, type Product } from "@/lib/medauth";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Product Management — MedAuth" },
      {
        name: "description",
        content:
          "Register and manage pharmaceutical products, categories and active ingredients on the MedAuth ledger.",
      },
      { property: "og:title", content: "Product Management — MedAuth" },
      {
        property: "og:description",
        content: "Manage registered products, categories and active ingredients.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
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
      status: "In review",
      description: String(data.get("description") ?? ""),
    };
    setProducts((p) => [next, ...p]);
    setAddOpen(false);
    toast.success(`${next.name} registered`, {
      description: `${next.id} submitted for ledger review.`,
    });
  }

  return (
    <AppShell
      title="Product management"
      subtitle={`${COMPANY.name} · registered product catalogue`}
      actions={
        <Button onClick={() => setAddOpen(true)}>
          <Plus className="size-4" /> Add new product
        </Button>
      }
    >
      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Registered products</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Active ingredient</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell className="text-muted-foreground">{p.category}</TableCell>
                  <TableCell className="text-muted-foreground">{p.ingredient}</TableCell>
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
        <DialogContent className="sm:max-w-lg">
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
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" name="category" required placeholder="Antibiotic" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ingredient">Active ingredient</Label>
                <Input id="ingredient" name="ingredient" required placeholder="Amoxicillin trihydrate" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="manufacturer">Manufacturer</Label>
              <Input id="manufacturer" name="manufacturer" defaultValue={COMPANY.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" rows={3} placeholder="Short clinical description" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Register product</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewing} onOpenChange={(o) => !o && setViewing(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{viewing?.name}</DialogTitle>
            <DialogDescription>{viewing?.id}</DialogDescription>
          </DialogHeader>
          <dl className="space-y-3 text-sm">
            <Row label="Category" value={viewing?.category} />
            <Row label="Active ingredient" value={viewing?.ingredient} />
            <Row label="Manufacturer" value={COMPANY.name} />
            <Row label="Status" value={viewing?.status} />
            <div>
              <dt className="text-muted-foreground">Description</dt>
              <dd className="mt-1 text-foreground">{viewing?.description}</dd>
            </div>
          </dl>
        </DialogContent>
      </Dialog>
    </AppShell>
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
