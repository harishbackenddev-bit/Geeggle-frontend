import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Button } from "@/components/ui";
import { homePathFor, useAuth } from "@/context/AuthContext";
import { authApi } from "@/services";
import { errMsg } from "@/lib/api";

/** Shared result handling for Google / LinkedIn / Apple: logs in, or asks a brand-new user to choose a role first. */
export const useSocialLogin = () => {
  const { loginWithToken } = useAuth();
  const nav = useNavigate();
  const [pending, setPending] = useState<{ signupToken: string; profile: { name: string; email: string } } | null>(null);
  const [busy, setBusy] = useState(false);

  const handle = (d: any) => {
    if (d.needsRole) return setPending({ signupToken: d.signupToken, profile: d.profile });
    loginWithToken(d.token, d.user);
    toast.success(d.isNew ? "Account created" : "Welcome back!");
    nav(homePathFor(d.user), { replace: true });
  };

  const run = async (fn: () => Promise<{ data: any }>) => {
    setBusy(true);
    try { handle((await fn()).data); } catch (e) { toast.error(errMsg(e, "Social sign-in failed")); return false; } finally { setBusy(false); }
    return true;
  };

  const pick = (role: "seeker" | "employer") => pending && run(() => authApi.socialComplete({ signupToken: pending.signupToken, role }));

  const picker = pending && (
    <div className="form-stack">
      <p className="auth-card__text">Welcome, <b>{pending.profile.name}</b> ({pending.profile.email}). How do you want to use Geeggle?</p>
      <div className="grid-2 grid-2--tight">
        <Button full loading={busy} onClick={() => pick("seeker")}>I want work</Button>
        <Button full variant="outline" loading={busy} onClick={() => pick("employer")}>I want to hire</Button>
      </div>
    </div>
  );

  return { run, busy, picker, pending };
};
