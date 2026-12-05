"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, DEMO_USER, type AuthResponse } from "@/lib/api";

export type AuthUser = AuthResponse["user"];

export function useAuth() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    api.syncSessionCookie();

    if (api.isDemoMode()) {
      setIsDemo(true);
      setUser(DEMO_USER);
      setLoading(false);
      return;
    }

    const token = api.getToken();
    if (!token) {
      setLoading(false);
      return;
    }

    api
      .getProfile()
      .then((profile) => {
        setIsDemo(false);
        setUser(profile);
      })
      .catch(() => {
        api.clearSession();
        setUser(null);
        setIsDemo(false);
      })
      .finally(() => setLoading(false));
  }, []);

  const enterDemo = (nextPath = "/components") => {
    api.enterDemoMode();
    setIsDemo(true);
    setUser(DEMO_USER);
    router.push(nextPath);
  };

  const logout = async () => {
    await api.logout();
    setUser(null);
    setIsDemo(false);
    router.push("/login");
  };

  return { user, loading, logout, setUser, isDemo, enterDemo };
}
