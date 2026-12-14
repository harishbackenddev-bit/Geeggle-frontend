import { FormEvent, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Mail, Phone, MessageSquare, Smartphone } from "lucide-react";
import toast from "react-hot-toast";
import { Button, Card, Input, PasswordInput, PillTabs } from "@/components/ui";
import { homePathFor, useAuth } from "@/context/AuthContext";
import { authApi } from "@/services";
import { errMsg } from "@/lib/api";
import { cn } from "@/lib/utils";

const Social = () => (
  <div className="social">
    <div className="social__divider"><span />or continue with<span /></div>
    <div className="social__grid">{["Google", "LinkedIn", "Apple"].map((p) => <button key={p} type="button" onClick={() => toast("Social login needs provider credentials – see backend README")} className="social__btn">{p}</button>)}</div>
  </div>
);

const METHODS = [{ key: "email", label: "Email OTP", icon: Mail }, { key: "sms", label: "SMS OTP", icon: Smartphone }, { key: "whatsapp", label: "WhatsApp OTP", icon: MessageSquare }] as const;

const Login = () => {
  const [sp] = useSearchParams();
  const nav = useNavigate();
  const loc = useLocation() as any;
  const { login, register, loginWithToken } = useAuth();
  const [tab, setTab] = useState(sp.get("tab") === "signup" ? "signup" : "login");
  const [mode, setMode] = useState<"password" | "otp" | "2fa">("password");
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ identifier: "", password: "", fullName: "", email: "", phone: "", role: "seeker" as "seeker" | "employer" });
  const [method, setMethod] = useState<"email" | "sms" | "whatsapp">("email");
  const [otpSent, setOtpSent] = useState(false);
  const [code, setCode] = useState("");
  const set = (k: string, v: string) => setF((s) => ({ ...s, [k]: v }));
  const done = (user: any) => nav(loc.state?.from && user.onboardingCompleted ? loc.state.from : homePathFor(user), { replace: true });

  const submitPassword = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true);
    if (tab === "login") {
      const r = await login(f.identifier, f.password);
      if (r.requires2FA) { setMode("2fa"); toast.success("Verification code sent to your email"); }
      else if (r.success) done(JSON.parse(JSON.stringify((await authApi.me()).data.data)));
      else toast.error(r.error!);
    } else {
      const r = await register({ fullName: f.fullName, email: f.email, phone: f.phone || undefined, password: f.password, role: f.role });
      if (r.success) nav("/onboarding", { replace: true }); else toast.error(r.error!);
    }
    setBusy(false);
  };

  const sendOtp = async () => {
    if (!f.identifier) return toast.error("Enter your email or phone");
    setBusy(true);
    try { await authApi.sendOtp({ identifier: f.identifier, method }); setOtpSent(true); toast.success("If the account exists, a code has been sent"); } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };
  const verify = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true);
    try {
      const r = mode === "2fa" ? await authApi.login2fa({ identifier: f.identifier, code }) : await authApi.verifyOtp({ identifier: f.identifier, code });
      loginWithToken(r.data.token, r.data.user); done(r.data.user);
    } catch (er) { toast.error(errMsg(er)); } finally { setBusy(false); }
  };

  return (
    <Card className="auth-card">
      <PillTabs className="ui-pilltabs--segmented auth-card__tabs" value={tab} onChange={(k) => { setTab(k); setMode("password"); setOtpSent(false); }} items={[{ key: "login", label: "Log In" }, { key: "signup", label: "Sign Up" }]} />
      {mode === "2fa" ? (
        <form onSubmit={verify} className="form-stack"><h2 className="auth-card__sub">Two-factor verification</h2><p className="auth-card__text">Enter the 6-digit code we emailed you.</p>
          <Input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" placeholder="123456" className="otp-input" required /><Button full size="lg" loading={busy}>Verify & Log In</Button></form>
      ) : mode === "otp" && tab === "login" ? (
        <div className="form-stack">
          <h2 className="auth-card__sub">Log in with OTP</h2>
          <div className="method-grid">{METHODS.map((m) => <button key={m.key} onClick={() => setMethod(m.key)} className={cn("choice-tile choice-tile--stack", method === m.key && "is-active")}><m.icon size={20} />{m.label}</button>)}</div>
          <Input label="Email or phone" icon={<Phone size={16} />} value={f.identifier} onChange={(e) => set("identifier", e.target.value)} placeholder="you@example.com or +91…" />
          {!otpSent ? <Button full size="lg" loading={busy} onClick={sendOtp}>Send OTP</Button> : (
            <form onSubmit={verify} className="form-stack form-stack--tight"><Input label="6-digit code" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" required /><Button full size="lg" loading={busy}>Verify & Log In</Button><button type="button" onClick={sendOtp} className="link-btn link-btn--center">Resend code</button></form>
          )}
          <button onClick={() => { setMode("password"); setOtpSent(false); }} className="link-btn link-btn--center link-btn--muted">Use password instead</button>
        </div>
      ) : (
        <form onSubmit={submitPassword} className="form-stack">
          {tab === "signup" ? (<>
            <div className="grid-2 grid-2--tight">{(["seeker", "employer"] as const).map((r) => <button type="button" key={r} onClick={() => set("role", r)} className={cn("choice-tile", f.role === r && "is-active")}>{r === "seeker" ? "I want work" : "I want to hire"}</button>)}</div>
            <Input label="Full name" required value={f.fullName} onChange={(e) => set("fullName", e.target.value)} />
            <Input label="Email" type="email" required value={f.email} onChange={(e) => set("email", e.target.value)} />
            <Input label="Phone (optional)" value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 98765 43210" />
          </>) : <Input label="Email or phone" required value={f.identifier} onChange={(e) => set("identifier", e.target.value)} placeholder="Enter your email or phone" />}
          <PasswordInput required minLength={tab === "signup" ? 8 : 1} value={f.password} onChange={(e) => set("password", e.target.value)} placeholder={tab === "signup" ? "At least 8 characters" : "Enter your password"} />
          {tab === "login" && <div className="auth-card__links"><button type="button" onClick={() => setMode("otp")} className="link-btn">Login with OTP</button><Link to="/forgot-password" className="link-btn">Forgot Password?</Link></div>}
          <Button full size="lg" loading={busy}>{tab === "login" ? "Log In" : "Create Account"}</Button>
          <Social />
        </form>
      )}
    </Card>
  );
};
export default Login;
