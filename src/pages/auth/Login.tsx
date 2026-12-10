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
  <div className="mt-5">
    <div className="mb-3 flex items-center gap-3 text-xs text-ink-mute"><span className="h-px flex-1 bg-slate-200" />or continue with<span className="h-px flex-1 bg-slate-200" /></div>
    <div className="grid grid-cols-3 gap-3">{["Google", "LinkedIn", "Apple"].map((p) => <button key={p} type="button" onClick={() => toast("Social login needs provider credentials – see backend README")} className="rounded-xl border border-slate-200 py-2.5 text-sm font-semibold hover:bg-slate-50">{p}</button>)}</div>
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
    <Card className="p-7">
      <PillTabs className="mb-6 rounded-full bg-slate-100 p-1 [&>button]:flex-1" value={tab} onChange={(k) => { setTab(k); setMode("password"); setOtpSent(false); }} items={[{ key: "login", label: "Log In" }, { key: "signup", label: "Sign Up" }]} />
      {mode === "2fa" ? (
        <form onSubmit={verify} className="space-y-4"><h2 className="text-xl font-extrabold">Two-factor verification</h2><p className="text-sm text-ink-soft">Enter the 6-digit code we emailed you.</p>
          <Input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" placeholder="123456" className="text-center text-2xl tracking-[0.5em]" required /><Button full size="lg" loading={busy}>Verify & Log In</Button></form>
      ) : mode === "otp" && tab === "login" ? (
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold">Log in with OTP</h2>
          <div className="grid grid-cols-3 gap-2">{METHODS.map((m) => <button key={m.key} onClick={() => setMethod(m.key)} className={cn("flex flex-col items-center gap-1 rounded-xl border p-3 text-xs font-semibold", method === m.key ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200")}><m.icon className="h-5 w-5" />{m.label}</button>)}</div>
          <Input label="Email or phone" icon={<Phone className="h-4 w-4" />} value={f.identifier} onChange={(e) => set("identifier", e.target.value)} placeholder="you@example.com or +91…" />
          {!otpSent ? <Button full size="lg" loading={busy} onClick={sendOtp}>Send OTP</Button> : (
            <form onSubmit={verify} className="space-y-3"><Input label="6-digit code" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" required /><Button full size="lg" loading={busy}>Verify & Log In</Button><button type="button" onClick={sendOtp} className="w-full text-center text-sm font-semibold text-brand-700">Resend code</button></form>
          )}
          <button onClick={() => { setMode("password"); setOtpSent(false); }} className="w-full text-center text-sm text-ink-soft">Use password instead</button>
        </div>
      ) : (
        <form onSubmit={submitPassword} className="space-y-4">
          {tab === "signup" ? (<>
            <div className="grid grid-cols-2 gap-3">{(["seeker", "employer"] as const).map((r) => <button type="button" key={r} onClick={() => set("role", r)} className={cn("rounded-xl border p-3 text-sm font-bold", f.role === r ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200")}>{r === "seeker" ? "I want work" : "I want to hire"}</button>)}</div>
            <Input label="Full name" required value={f.fullName} onChange={(e) => set("fullName", e.target.value)} />
            <Input label="Email" type="email" required value={f.email} onChange={(e) => set("email", e.target.value)} />
            <Input label="Phone (optional)" value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 98765 43210" />
          </>) : <Input label="Email or phone" required value={f.identifier} onChange={(e) => set("identifier", e.target.value)} placeholder="Enter your email or phone" />}
          <PasswordInput required minLength={tab === "signup" ? 8 : 1} value={f.password} onChange={(e) => set("password", e.target.value)} placeholder={tab === "signup" ? "At least 8 characters" : "Enter your password"} />
          {tab === "login" && <div className="flex items-center justify-between text-sm"><button type="button" onClick={() => setMode("otp")} className="font-semibold text-brand-700">Login with OTP</button><Link to="/forgot-password" className="font-semibold text-brand-700">Forgot Password?</Link></div>}
          <Button full size="lg" loading={busy}>{tab === "login" ? "Log In" : "Create Account"}</Button>
          <Social />
        </form>
      )}
    </Card>
  );
};
export default Login;
