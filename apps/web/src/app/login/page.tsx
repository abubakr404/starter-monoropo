"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@starter-monoropo/ui/templates/auth-layout";
import {
  LoginContent,
  type LoginContentMode,
} from "@starter-monoropo/ui/templates/login-content";
import { api } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [locale] = useState<"en" | "ar">("en");
  const [mode, setMode] = useState<LoginContentMode>("signIn");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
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
      if (mode === "otp") {
        setMode("signIn");
        return;
      }
      if (mode === "signUp") {
        setMode("otp");
        return;
      }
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
    <AuthLayout
      title={locale === "ar" ? "تسجيل الدخول" : "Sign in"}
      description={
        locale === "ar"
          ? "استخدم نموذج LoginContent من نظام التصميم"
          : "Aligned with Figma LoginContent"
      }
    >
      <LoginContent
        locale={locale}
        mode={mode}
        email={email}
        password={password}
        name={name}
        otp={otp}
        error={error}
        loading={loading}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onNameChange={setName}
        onOtpChange={setOtp}
        onSubmit={handleSubmit}
        onModeChange={setMode}
        onSkip={handleSkipLogin}
        showSkip
        className="mx-auto border-0 p-0 shadow-none"
      />
    </AuthLayout>
  );
}
