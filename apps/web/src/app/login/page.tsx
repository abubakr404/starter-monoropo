"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@starter-monoropo/ui/templates/auth-layout";
import { Button } from "@starter-monoropo/ui/atoms/button";
import { FormField } from "@starter-monoropo/ui/molecules/form-field";
import { Card, CardContent } from "@starter-monoropo/ui/molecules/card";
import { api } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const nextPath = () => {
    const next = new URLSearchParams(window.location.search).get("next");
    return next?.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { accessToken, refreshToken } = await api.login(email, password);
      api.setSession(accessToken, refreshToken);
      router.push(nextPath());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSkipLogin = () => {
    api.enterDemoMode();
    const next = new URLSearchParams(window.location.search).get("next");
    const dest =
      next?.startsWith("/") && !next.startsWith("//") ? next : "/components";
    router.push(dest);
  };

  return (
    <AuthLayout title="Welcome back" description="Sign in to your account">
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <FormField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleSkipLogin}
              data-testid="skip-login"
            >
              تخطي تسجيل الدخول / Skip login
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Browse the components gallery and demo shell without credentials.
            </p>
          </form>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
