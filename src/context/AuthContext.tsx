import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { authApi } from "@/services";
import { errMsg } from "@/lib/api";
import { disablePush } from "@/lib/push";
import type { User } from "@/types";

interface AuthCtx {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (identifier: string, password: string) => Promise<{ success: boolean; requires2FA?: boolean; identifier?: string; method?: string; error?: string }>;
  loginWithToken: (token: string, user: User) => void;
  register: (b: { fullName: string; email: string; phone?: string; password: string; role: "seeker" | "employer" }) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
  setUser: (u: User | null) => void;
}

const AuthContext = createContext<AuthCtx | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!localStorage.getItem("token")) { setUser(null); setLoading(false); return; }
    try { const r = await authApi.me(); setUser(r.data.data); }
    catch { localStorage.removeItem("token"); setUser(null); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    refresh();
    const h = () => setUser(null);
    window.addEventListener("geeggle:logout", h);
    return () => window.removeEventListener("geeggle:logout", h);
  }, [refresh]);

  const loginWithToken = (token: string, u: User) => { localStorage.setItem("token", token); setUser(u); };

  const login: AuthCtx["login"] = async (identifier, password) => {
    try {
      const r = await authApi.login({ identifier, password });
      if (r.data.requires2FA) return { success: true, requires2FA: true, identifier: r.data.identifier, method: r.data.method };
      loginWithToken(r.data.token, r.data.user);
      return { success: true };
    } catch (e) { return { success: false, error: errMsg(e, "Login failed") }; }
  };

  const register: AuthCtx["register"] = async (b) => {
    try { const r = await authApi.register(b); loginWithToken(r.data.token, r.data.user); return { success: true }; }
    catch (e) { return { success: false, error: errMsg(e, "Registration failed") }; }
  };

  const logout = async () => {
    await disablePush();
    try { await authApi.logout(); } catch { /* ignore */ }
    localStorage.removeItem("token");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, isAuthenticated: !!user, login, loginWithToken, register, logout, refresh, setUser }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const c = useContext(AuthContext);
  if (!c) throw new Error("useAuth must be used within AuthProvider");
  return c;
};

export const homePathFor = (u: User | null) => (!u ? "/login" : !u.onboardingCompleted ? "/onboarding" : u.role === "employer" ? "/employer/dashboard" : "/seeker/dashboard");
