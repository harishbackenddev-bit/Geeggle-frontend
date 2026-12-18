import { FormEvent, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  Mail,
  Phone,
  MessageSquare,
  Smartphone,
  Lock,
  Check,
  Eye,
  EyeOff,
} from "lucide-react";
import toast from "react-hot-toast";
import { Button, Card, Input, PasswordInput, PillTabs } from "@/components/ui";
import { homePathFor, useAuth } from "@/context/AuthContext";
import { authApi } from "@/services";
import { errMsg } from "@/lib/api";
import { cn } from "@/lib/utils";
import { getConfig, PublicConfig } from "@/lib/config";
import { appleSignIn, rememberRole, startRedirectLogin } from "@/lib/social";
import { useSocialLogin } from "@/hooks/useSocialLogin";

/* ---------- Social ---------- */
const GoogleIcon = () => (
  <svg width="25" height="25" viewBox="0 0 48 48" aria-hidden>
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C41.4 35.6 44 30.2 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden>
    <path fill="#0A66C2" d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.6c0-1.34-.03-3.07-1.9-3.07-1.9 0-2.19 1.46-2.19 2.97V21H9z" />
  </svg>
);

const AppleIcon = () => (
  <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden>
    <g transform="translate(-1.5, -1.5) scale(1.15)">
      <path fill="#000" d="M16.36 12.9c.02 2.2 1.93 2.93 1.95 2.94-.02.05-.3 1.05-1.02 2.07-.61.9-1.25 1.8-2.26 1.82-.99.02-1.31-.59-2.44-.59-1.13 0-1.49.57-2.42.61-.97.04-1.71-.97-2.33-1.87-1.27-1.84-2.24-5.2-.94-7.47.65-1.13 1.8-1.84 3.06-1.86.95-.02 1.85.64 2.44.64.58 0 1.69-.79 2.85-.67.49.02 1.85.2 2.72 1.48-.07.04-1.62.95-1.61 2.9zM14.5 6.2c.52-.63.87-1.5.77-2.37-.75.03-1.66.5-2.2 1.13-.48.55-.9 1.44-.79 2.29.84.06 1.7-.42 2.22-1.05z" />
    </g>
  </svg>
);
const WhatsappIcon = () => (
 
  <svg className="whatsappIcon" width="24px" height="24px" viewBox="0 0 24 24" role="img" xmlns="http://www.w3.org/2000/svg"><title>WhatsApp icon</title><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
 
);

const SOCIALS = [
  { key: "google", label: "Google", icon: GoogleIcon },
  { key: "linkedin", label: "LinkedIn", icon: LinkedInIcon },
  { key: "apple", label: "Apple", icon: AppleIcon },
] as const;

const Social = ({ role, onApple, busy }: { role?: "seeker" | "employer"; onApple: () => void; busy: boolean }) => {
  const [cfg, setCfg] = useState<PublicConfig | null>(null);
  useEffect(() => { getConfig().then(setCfg); }, []);
  const start = async (key: (typeof SOCIALS)[number]["key"]) => {
    try {
      if (key === "apple") return onApple();
      rememberRole(role);
      await startRedirectLogin(key);
    } catch (e: any) { toast.error(e.message || "Social login failed"); }
  };
  return (
    <div className="social">
      <div className="social__divider"><span />Or continue with<span /></div>
      <div className="social__grid">
        {SOCIALS.map(({ key, label, icon: Icon }) => (
          <button key={key} type="button" disabled={busy || (!!cfg && !cfg.social[key])} title={cfg && !cfg.social[key] ? `${label} login is not configured` : undefined}
            onClick={() => start(key)} className={`social__btn social__btn--${key}`}>
            <Icon /><span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

/* ---------- OTP methods ---------- */
const METHODS = [
  { key: "email", label: "Email OTP", desc: "Get code on your email", icon: Mail },
  { key: "sms", label: "SMS OTP", desc: "Get code via SMS", icon: MessageSquare },
  { key: "whatsapp", label: "WhatsApp OTP", desc: "Get code via WhatsApp", icon: WhatsappIcon },
] as const;

/* ---------- Footer ---------- */
const AuthFooter = ({
  tab,
  onSwitch,
}: {
  tab: "login" | "signup";
  onSwitch: (t: "login" | "signup") => void;
}) => (
  <footer className="auth-card__footer">
    {tab === "login" ? (
      <>
        Don&apos;t have an account?{" "}
        <button type="button" className="link-btn" onClick={() => onSwitch("signup")}>
          Sign Up Free
        </button>
      </>
    ) : (
      <>
        Already have an account?{" "}
        <button type="button" className="link-btn" onClick={() => onSwitch("login")}>
          Log In
        </button>
      </>
    )}
  </footer>
);

/* ---------- Login ---------- */
const Login = () => {
  const [sp] = useSearchParams();
  const nav = useNavigate();
  const loc = useLocation() as any;
  const { login, register, loginWithToken } = useAuth();

  const [tab, setTab] = useState<"login" | "signup">(
    sp.get("tab") === "signup" ? "signup" : "login"
  );
  const [mode, setMode] = useState<"password" | "otp" | "2fa">("password");
  const [busy, setBusy] = useState(false);
  const social = useSocialLogin();
  const [cfg, setCfg] = useState<PublicConfig | null>(null);
  useEffect(() => { getConfig().then(setCfg); }, []);

  const [f, setF] = useState({
    identifier: "",
    password: "",
    fullName: "",
    email: "",
    phone: "",
    role: "seeker" as "seeker" | "employer",
  });

  const [method, setMethod] = useState<"email" | "sms" | "whatsapp">("email");
  const [otpSent, setOtpSent] = useState(false);
  const [code, setCode] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [twoFaVia, setTwoFaVia] = useState("email");

  const set = (k: string, v: string) => setF((s) => ({ ...s, [k]: v }));

  const done = (user: any) =>
    nav(
      loc.state?.from && user.onboardingCompleted
        ? loc.state.from
        : homePathFor(user),
      { replace: true }
    );

  const headerTitle =
    tab === "signup"
      ? "Create Your Account"
      : mode === "2fa"
        ? "Two-Factor Verification"
        : "Welcome Back";

  const headerSubtitle =
    tab === "signup"
      ? "Sign up to start using Geeggle"
      : mode === "2fa"
        ? `Enter the 6-digit code sent to your ${twoFaVia}`
        : mode === "otp"
          ? "Log in to your Geeggle account using OTP"
          : "Log in to your Geeggle account";

  const doApple = async () => {
    try {
      const r = await appleSignIn();
      if (r) await social.run(() => authApi.social("apple", { ...r, role: tab === "signup" ? f.role : undefined }));
    } catch (e: any) { toast.error(e.message); }
  };

  const submitPassword = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    if (tab === "login") {
      const r = await login(f.identifier, f.password);
      if (r.requires2FA) {
        setMode("2fa");
        setTwoFaVia(r.method === "sms" ? "phone (SMS)" : r.method === "whatsapp" ? "WhatsApp" : "email");
        toast.success("Verification code sent");
      } else if (r.success) {
        done(JSON.parse(JSON.stringify((await authApi.me()).data.data)));
      } else {
        toast.error(r.error!);
      }
    } else {
      const r = await register({
        fullName: f.fullName,
        email: f.email,
        phone: f.phone || undefined,
        password: f.password,
        role: f.role,
      });
      if (r.success) nav("/onboarding", { replace: true });
      else toast.error(r.error!);
    }
    setBusy(false);
  };

  const sendOtp = async () => {
    if (!f.identifier) return toast.error("Enter your email or phone");
    setBusy(true);
    try {
      await authApi.sendOtp({ identifier: f.identifier, method });
      setOtpSent(true);
      toast.success("If the account exists, a code has been sent");
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setBusy(false);
    }
  };

  const verify = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const r =
        mode === "2fa"
          ? await authApi.login2fa({ identifier: f.identifier, code })
          : await authApi.verifyOtp({ identifier: f.identifier, code });
      loginWithToken(r.data.token, r.data.user);
      done(r.data.user);
    } catch (er) {
      toast.error(errMsg(er));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="auth-card">
      <PillTabs
        className="ui-pilltabs--segmented auth-card__tabs"
        value={tab}
        onChange={(k) => {
          setTab(k as "login" | "signup");
          setMode("password");
          setOtpSent(false);
        }}
        items={[
          { key: "login", label: "Log In" },
          { key: "signup", label: "Sign Up" },
        ]}
      />

      <div className="auth-card__header">
        <h2>{headerTitle}</h2>
        <p>{headerSubtitle}</p>
      </div>

      {social.picker ? social.picker : /* ---------- 2FA ---------- */
      mode === "2fa" ? (
        <form onSubmit={verify} className="form-stack">
          <p className="auth-card__text">
            Enter the 6-digit code sent to your {twoFaVia}.
          </p>
          <Input
            value={code}
            onChange={(e) =>
              setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
            }
            inputMode="numeric"
            placeholder="123456"
            className="otp-input"
            required
          />
          <Button full size="lg" loading={busy}>
            Verify &amp; Log In
          </Button>
        </form>
      ) : /* ---------- OTP ---------- */
        mode === "otp" && tab === "login" ? (
          <div className="form-stack">
            {/* Identifier first (matches image) */}
            <Input
              label="Enter Email or Mobile Number"
              icon={<Mail size={16} />}
              value={f.identifier}
              onChange={(e) => set("identifier", e.target.value)}
              placeholder="e.g. you@example.com or +91 98765 43210"
              required
            />

            <p className="auth-card__sub">Choose OTP Method</p>
            <div className="method-grid">
              {METHODS.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setMethod(m.key)}
                  className={cn(
                    "choice-tile choice-tile--stack",
                    method === m.key && "is-active"
                  )}
                >
                  {method === m.key && (
                    <span className="choice-tile__check">
                      <Check size={12} strokeWidth={3} />
                    </span>
                  )}
                  <m.icon size={30} />
                  <span className="choice-tile__title">{m.label}</span>
                  <small className="choice-tile__desc">{m.desc}</small>
                </button>
              ))}
            </div>

            {!otpSent ? (
              <Button full size="lg" loading={busy} onClick={sendOtp}>
                Send OTP
              </Button>
            ) : (
              <form onSubmit={verify} className="form-stack form-stack--tight">
                <Input
                  label="6-digit code"
                  value={code}
                  onChange={(e) =>
                    setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  inputMode="numeric"
                  required
                />
                <Button full size="lg" loading={busy}>
                  Verify &amp; Log In
                </Button>
                <button
                  type="button"
                  onClick={sendOtp}
                  className="link-btn link-btn--center"
                >
                  Resend code
                </button>
              </form>
            )}

            <button
              onClick={() => {
                setMode("password");
                setOtpSent(false);
              }}
              className="link-btn link-btn--center link-btn--muted"
            >
              Use password instead
            </button>
          </div>
        ) : (
          /* ---------- Password / Signup ---------- */
          <form onSubmit={submitPassword} className="form-stack">
            {tab === "signup" ? (
              <>
                <div className="grid-2 grid-2--tight">
                  {(["seeker", "employer"] as const).map((r) => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => set("role", r)}
                      className={cn("choice-tile", f.role === r && "is-active")}
                    >
                      {r === "seeker" ? "I want work" : "I want to hire"}
                    </button>
                  ))}
                </div>
                <Input
                  label="Full name"
                  required
                  value={f.fullName}
                  onChange={(e) => set("fullName", e.target.value)}
                />
                <Input
                  label="Email"
                  type="email"
                  required
                  value={f.email}
                  onChange={(e) => set("email", e.target.value)}
                />
                <Input
                  label="Phone (optional)"
                  value={f.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </>
            ) : (
              <Input
                label="Email or Phone"
                icon={<Mail size={16} />}
                required
                value={f.identifier}
                onChange={(e) => set("identifier", e.target.value)}
                placeholder="Enter your email or mobile number"
              />
            )}

            <PasswordInput
              label="Password"
              icon={<Lock size={16} />}
              required
              minLength={tab === "signup" ? 8 : 1}
              value={f.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder={
                tab === "signup"
                  ? "At least 8 characters"
                  : "Enter your password"
              }
            />

            {tab === "login" && (
              <div className="auth-card__links auth-card__links--end">
                <button
                  type="button"
                  onClick={() => setMode("otp")}
                  className="link-btn"
                >
                  Login with OTP
                </button>
                <Link to="/forgot-password" className="link-btn">
                  Forgot Password?
                </Link>
              </div>
            )}

            <Button full size="lg" loading={busy}>
              {tab === "login" ? "Log In" : "Create Account"}
            </Button>
          </form>
        )}

      {/* Social + footer shown in every mode (matches images) */}
      {mode !== "2fa" && !social.pending && <Social role={tab === "signup" ? f.role : undefined} onApple={doApple} busy={social.busy} />}
      <AuthFooter
        tab={tab}
        onSwitch={(t) => {
          setTab(t);
          setMode("password");
          setOtpSent(false);
        }}
      />
    </Card>
  );
};

export default Login;