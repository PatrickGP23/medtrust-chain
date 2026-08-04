import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONSUMER } from "@/lib/medauth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Consumer Login — MedAuth | WISSEN Group" },
      {
        name: "description",
        content:
          "Sign in to MedAuth as a consumer to scan medication barcodes and check authenticity against the blockchain ledger.",
      },
      { property: "og:title", content: "Consumer Login — MedAuth" },
      {
        property: "og:description",
        content: "Sign in to verify your medication with MedAuth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(CONSUMER.email);
  const [password, setPassword] = useState("demo1234");
  const [sent, setSent] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShieldCheck className="size-5" />
          </span>
          <div className="leading-tight">
            <p className="text-lg font-semibold text-foreground">MedAuth</p>
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
              WISSEN Group
            </p>
          </div>
        </div>

        <Card className="rounded-2xl shadow-card">
          <CardHeader className="space-y-3">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/20 bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">
              <User className="size-3.5" /> Role: Consumer
            </span>
            <CardTitle className="text-xl">Sign in to verify your medication</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                navigate({ to: "/dashboard" });
              }}
            >
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  maxLength={255}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  maxLength={128}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="h-11 w-full">
                Sign in
              </Button>
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setSent(true)}
                  className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              {sent ? (
                <p className="rounded-xl border border-border bg-muted p-3 text-center text-sm text-muted-foreground">
                  If an account exists for {email}, a reset link is on its way.
                </p>
              ) : null}
            </form>
          </CardContent>
        </Card>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Prototype demo — no real credentials are checked.
        </p>
      </div>
    </div>
  );
}
