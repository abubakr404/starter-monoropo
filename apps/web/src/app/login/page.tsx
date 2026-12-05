"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoginPage } from "@starter-monoropo/ui/templates/login-page";
import { LoginWebPage } from "@starter-monoropo/ui/templates/login-web-page";
import { useShellVariant } from "@starter-monoropo/ui/lib/use-shell-variant";
import type { LoginContentMode } from "@starter-monoropo/ui/templates/login-content";
import { api } from "@/lib/api";

export default function LoginRoutePage() {
  const router = useRouter();
  const shell = useShellVariant();
  const [locale] = useState<"en" | "ar">("en");
  const [mode, setMode] = useState<LoginContentMode>("phone");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("50 123 4567");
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
      if (mode === "phone") {
        setMode("otp");
        return;
      }
      if (mode === "otp") {
        if (otp.replace(/\D/g, "").length < 6) {
          setMode("error");
          return;
        }
        setMode("email");
        return;
      }
      if (mode === "error") {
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

  const shared = {
    locale,
    mode,
    email,
    password,
    phone,
    otp,
    error,
    loading,
    onEmailChange: setEmail,
    onPasswordChange: setPassword,
    onPhoneChange: setPhone,
    onOtpChange: setOtp,
    onSubmit: handleSubmit,
    onModeChange: setMode,
    onSkip: handleSkipLogin,
    showSkip: true as const,
  };

  if (shell === "web") {
    return <LoginWebPage {...shared} />;
  }

  return <LoginPage {...shared} />;
}
