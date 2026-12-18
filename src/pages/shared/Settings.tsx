import { FormEvent, useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CreditCard, Eye, Laptop, Lock, Mail, Monitor, ShieldCheck, Smartphone, Trash2, User, CheckCircle2, Camera, BellRing } from "lucide-react";
import toast from "react-hot-toast";
import { Avatar, Badge, Button, Card, Input, Modal, PasswordInput, Select, Textarea, Toggle } from "@/components/ui";
import { PageBanner } from "@/components/common";
import { TIME_ZONES } from "@/constants";
import { useAuth } from "@/context/AuthContext";
import { useFetch } from "@/hooks/useFetch";
import { userApi } from "@/services";
import { errMsg } from "@/lib/api";
import { cn, formatDate } from "@/lib/utils";
import { getConfig, PublicConfig } from "@/lib/config";
import { disablePush, enablePush, isPushActive, pushPermission } from "@/lib/push";

const MENU = [["personal", "Personal Information", User], ["notifications", "Email & Notifications", Mail], ["security", "Security & Login", ShieldCheck], ["billing", "Payment & Billing", CreditCard], ["privacy", "Privacy & Visibility", Eye], ["delete", "Delete Account", Trash2]] as const;

const Personal = () => {
  const { user, refresh, setUser } = useAuth();
  const [d, setD] = useState<any>({ fullName: user?.fullName || "", headline: user?.headline || "", phone: user?.phone || "", location: user?.location || "", timeZone: user?.timeZone || TIME_ZONES[0], about: user?.about || "" });
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const set = (k: string, v: string) => setD((s: any) => ({ ...s, [k]: v }));
  const save = async (e: FormEvent) => { e.preventDefault(); setBusy(true); try { const r = await userApi.updateProfile(d); setUser(r.data.data); toast.success("Changes saved"); } catch (er) { toast.error(errMsg(er)); } finally { setBusy(false); } };
  const photo = async (f?: File) => { if (!f) return; if (f.size > 5 * 1024 * 1024) return toast.error("Max 5MB"); try { await userApi.uploadAvatar(f); await refresh(); toast.success("Photo updated"); } catch (e) { toast.error(errMsg(e)); } };
  return (
    <form onSubmit={save} className="form-stack">
      <div><h2 className="settings__h">Personal Information</h2><p className="ui-muted-soft">Update your personal details and contact information.</p></div>
      <div className="photo-row"><span className="photo-row__avatar"><Avatar src={user?.avatar} name={user?.fullName} size={84} /><span className="photo-row__btn photo-row__btn--static"><Camera size={14} /></span></span>
        <div><b>Profile Photo</b><p className="ui-muted-soft">JPG, PNG up to 5MB. Recommended size 400 × 400 px.</p><div className="inline-actions"><Button type="button" size="sm" variant="outline" onClick={() => ref.current?.click()}>Change Photo</Button><Button type="button" size="sm" variant="ghost" className="ui-btn--bordered" onClick={() => toast("Remove is not available yet")}>Remove</Button></div><input hidden ref={ref} type="file" accept="image/png,image/jpeg" onChange={(e) => photo(e.target.files?.[0])} /></div></div>
      <div className="grid-2">
        <Input label="Full Name" required value={d.fullName} onChange={(e) => set("fullName", e.target.value)} /><Input label="Headline" value={d.headline} onChange={(e) => set("headline", e.target.value)} />
        <Input label="Email Address" disabled value={user?.email || ""} right={user?.emailVerified ? <span className="verified-tag"><CheckCircle2 size={16} />Verified</span> : <span className="unverified-tag">Unverified</span>} />
        <Input label="Phone Number" value={d.phone} onChange={(e) => set("phone", e.target.value)} /><Input label="Location" value={d.location} onChange={(e) => set("location", e.target.value)} /><Select label="Time Zone" value={d.timeZone} onChange={(e) => set("timeZone", e.target.value)} options={TIME_ZONES} />
      </div>
      <Textarea label="About Me" maxChars={500} value={d.about} onChange={(e) => set("about", e.target.value)} />
      <div className="form-actions"><Button loading={busy}>Save Changes</Button><Button type="button" variant="ghost" onClick={() => setD({ fullName: user?.fullName || "", headline: user?.headline || "", phone: user?.phone || "", location: user?.location || "", timeZone: user?.timeZone || TIME_ZONES[0], about: user?.about || "" })}>Cancel</Button></div>
    </form>
  );
};

const Prefs = ({ title, sub, field, items }: { title: string; sub: string; field: "notificationPrefs" | "privacy"; items: [string, string, string][] }) => {
  const { user, setUser } = useAuth();
  const vals = (user?.[field] || {}) as Record<string, boolean>;
  const toggle = async (k: string, v: boolean) => {
    const next = { ...vals, [k]: v };
    try { const r = await userApi.settings({ [field]: next }); setUser({ ...user!, [field]: r.data.data[field] }); toast.success("Saved"); } catch (e) { toast.error(errMsg(e)); }
  };
  return (<div><h2 className="settings__h">{title}</h2><p className="ui-muted-soft settings__sub">{sub}</p><div className="divided">{items.map(([k, t, s]) => <div key={k} className="pref-row"><div className="pref-row__main"><b>{t}</b><p className="ui-muted-soft">{s}</p></div><Toggle checked={!!vals[k]} onChange={(v) => toggle(k, v)} label={t} /></div>)}</div></div>);
};

const Verification = () => {
  const { user, setUser } = useAuth();
  const [cfg, setCfg] = useState<PublicConfig | null>(null);
  useEffect(() => { getConfig().then(setCfg); }, []);
  const [phone, setPhone] = useState(user?.phone || "");
  const [via, setVia] = useState<"sms" | "whatsapp">("sms");
  const [sent, setSent] = useState<"" | "email" | "phone">("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const run = async (fn: () => Promise<any>, after?: (r: any) => void) => { setBusy(true); try { const r = await fn(); toast.success(r.data.message); after?.(r); } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); } };
  return (
    <div className="sec-box">
      <div className="sec-box__row sec-box__row--head"><span className="sec-box__icon"><CheckCircle2 size={24} /></span><div><b>Verification</b><p className="ui-muted-soft">Verified email and phone help secure your account and enable OTP login.</p></div></div>
      <div className="verify-row"><Mail size={18} /><span>{user?.email}</span>{user?.emailVerified ? <Badge>Verified</Badge> : sent === "email" ? (<><Input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="6-digit code" /><Button size="sm" loading={busy} onClick={() => run(() => userApi.confirmEmailVerification(code), () => { setUser({ ...user!, emailVerified: true }); setSent(""); setCode(""); })}>Verify</Button></>) : <Button size="sm" variant="outline" loading={busy} onClick={() => run(() => userApi.sendEmailVerification(), () => { setSent("email"); setCode(""); })}>Verify email</Button>}</div>
      <div className="verify-row"><Smartphone size={18} />
        {user?.phone && user.phoneVerified ? <><span>{user.phone}</span><Badge>Verified</Badge></> : sent === "phone" ? (<><span>{phone}</span><Input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="6-digit code" /><Button size="sm" loading={busy} onClick={() => run(() => userApi.confirmPhoneVerification(phone, code), (r) => { setUser({ ...user!, phone: r.data.data.phone, phoneVerified: true }); setSent(""); setCode(""); })}>Verify</Button></>) : (<>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" />
          <Select value={via} onChange={(e) => setVia(e.target.value as any)} options={[{ value: "sms", label: "SMS" }, ...(cfg?.features.whatsapp ?? true ? [{ value: "whatsapp", label: "WhatsApp" }] : [])]} />
          <Button size="sm" variant="outline" loading={busy} onClick={() => run(() => userApi.sendPhoneVerification(phone, via), () => { setSent("phone"); setCode(""); })}>Send code</Button></>)}
      </div>
    </div>
  );
};

const ConnectedAccounts = () => {
  const { user, setUser } = useAuth();
  const list = user?.authProviders || [];
  if (!list.length) return null;
  const unlink = async (p: string) => { try { const r = await userApi.unlinkProvider(p); setUser({ ...user!, authProviders: r.data.data }); toast.success("Disconnected"); } catch (e) { toast.error(errMsg(e)); } };
  return (
    <div className="sec-box"><div className="sec-box__row sec-box__row--head"><span className="sec-box__icon"><Lock size={24} /></span><div><b>Connected accounts</b><p className="ui-muted-soft">Sign-in methods linked to your account.</p></div></div>
      <ul className="provider-list">{list.map((a) => <li key={a.provider}><span style={{ textTransform: "capitalize" }}>{a.provider}{a.email ? ` · ${a.email}` : ""}</span><Button size="sm" variant="ghost" className="ui-btn--bordered" onClick={() => unlink(a.provider)}>Disconnect</Button></li>)}</ul></div>
  );
};

const PushDevice = () => {
  const [cfg, setCfg] = useState<PublicConfig | null>(null);
  const [on, setOn] = useState(isPushActive());
  const [busy, setBusy] = useState(false);
  useEffect(() => { getConfig().then(setCfg); }, []);
  if (!cfg) return null;
  const perm = pushPermission();
  const configured = !!cfg.firebase && cfg.features.push;
  const toggle = async (v: boolean) => {
    setBusy(true);
    try {
      if (v) { const ok = await enablePush(true); setOn(ok); toast[ok ? "success" : "error"](ok ? "Push notifications enabled on this browser" : "Permission was not granted"); }
      else { await disablePush(); setOn(false); toast.success("Push notifications turned off on this browser"); }
    } finally { setBusy(false); }
  };
  return (
    <div className="sec-box"><div className="sec-box__row"><span className="sec-box__icon"><BellRing size={24} /></span>
      <div className="sec-box__main"><b>Push notifications on this device</b><p className="ui-muted-soft">{!configured ? "Push notifications are not configured yet." : perm === "unsupported" ? "This browser does not support push notifications." : perm === "denied" ? "Blocked in browser settings – allow notifications for this site to enable." : "Get instant alerts even when Geeggle is closed."}</p></div>
      <Toggle checked={on} onChange={toggle} label="Push" disabled={!configured || busy || perm === "unsupported" || perm === "denied"} /></div>
      {on && <div className="verify-row"><Button size="sm" variant="outline" onClick={async () => { try { const r = await userApi.testPush(); toast.success(r.data.message); } catch (e) { toast.error(errMsg(e)); } }}>Send test notification</Button></div>}
    </div>
  );
};

const Notifications = ({ prefs }: { prefs: JSX.Element }) => <div className="form-stack">{prefs}<PushDevice /></div>;

const Security = () => {
  const { user, setUser } = useAuth();
  const { data, reload } = useFetch<any>(() => userApi.sessions(), []);
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });
  const [busy, setBusy] = useState(false);
  const change = async (e: FormEvent) => { e.preventDefault(); setBusy(true); try { await userApi.changePassword(pw); toast.success("Password changed"); setOpen(false); setPw({ currentPassword: "", newPassword: "" }); } catch (er) { toast.error(errMsg(er)); } finally { setBusy(false); } };
  const two = async (v: boolean, method: "email" | "sms" | "whatsapp" = "email") => { try { const r = await userApi.twoFactor(v, method); setUser({ ...user!, ...r.data.data }); toast.success(r.data.message); } catch (e) { toast.error(errMsg(e)); } };
  const icon = (d: string) => d === "Phone" ? Smartphone : d === "Tablet" ? Monitor : Laptop;
  const Row = ({ I, title, sub, children }: any) => <div className="sec-box"><div className="sec-box__row"><span className="sec-box__icon"><I size={24} /></span><div className="sec-box__main"><b>{title}</b><p className="ui-muted-soft">{sub}</p></div>{children}</div></div>;
  return (
    <div className="form-stack">
      <div><h2 className="settings__h">Security & Login</h2><p className="ui-muted-soft">Keep your account safe and secure.</p></div>
      <Row I={Lock} title="Change Password" sub="Update your password to keep your account secure."><Button variant="outline" onClick={() => setOpen(true)}>Change Password</Button></Row>
      <div className="sec-box"><div className="sec-box__row"><span className="sec-box__icon"><Smartphone size={24} /></span><div className="sec-box__main"><b>Two-Factor Authentication (2FA)</b><p className="ui-muted-soft">Add an extra layer of security to your account.</p></div><Toggle checked={!!user?.twoFactorEnabled} onChange={(v) => two(v, user?.twoFactorMethod || "email")} label="2FA" /></div>
        {user?.twoFactorEnabled && <div className="notice"><CheckCircle2 size={20} />Two-factor authentication is enabled. A code is sent by {user.twoFactorMethod === "sms" ? "SMS" : user.twoFactorMethod === "whatsapp" ? "WhatsApp" : "email"} at each login.</div>}
        <div className="verify-row"><Select label="Send codes via" value={user?.twoFactorMethod || "email"} onChange={(e) => two(true, e.target.value as any)} options={[{ value: "email", label: "Email" }, { value: "sms", label: "SMS (verified phone)" }, { value: "whatsapp", label: "WhatsApp (verified phone)" }]} /></div></div>
      <Verification />
      <ConnectedAccounts />
      <div className="sec-box"><div className="sec-box__row sec-box__row--head"><span className="sec-box__icon"><Laptop size={24} /></span><div><b>Login Sessions</b><p className="ui-muted-soft">Manage and review your active login sessions.</p></div></div>
        <ul className="divided list-reset">{data?.data?.map((s: any) => { const I = icon(s.device); return (
          <li key={s._id} className="session-row"><I size={24} className="ui-muted-soft" /><div className="session-row__main"><b>{s.device} – {s.os}</b><div className="ui-muted-soft session-row__sub">{s.current ? `Current session · ${s.browser} on ${s.os}` : `Last active: ${formatDate(s.lastActiveAt, { month: "short", day: "numeric", year: "numeric" })}`}</div></div>
            {s.current ? <Badge>Active</Badge> : <Button size="sm" variant="ghost" className="ui-btn--bordered" onClick={async () => { await userApi.revokeSession(s._id); toast.success("Signed out"); reload(); }}>Sign Out</Button>}</li>); })}</ul></div>
      <Modal open={open} onClose={() => setOpen(false)} title="Change password"><form onSubmit={change} className="form-stack"><PasswordInput label="Current password" required value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /><PasswordInput label="New password" minLength={8} required value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /><div className="form-actions form-actions--end"><Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button loading={busy}>Update</Button></div></form></Modal>
    </div>
  );
};

const Billing = () => { const { user } = useAuth(); return (<div><h2 className="settings__h">Payment & Billing</h2><p className="ui-muted-soft settings__sub">Manage your plan and payment methods.</p><Card tint className="plan-card"><div><b>Current plan: {user?.plan === "pro" ? "Pro" : "Free"}</b><p className="ui-muted-soft">Upgrade to Pro for more visibility and priority support.</p></div><Button onClick={() => toast("Connect a payment provider (Stripe/Razorpay) to enable billing")}>Upgrade</Button></Card></div>); };

const Delete = () => {
  const { logout } = useAuth(); const nav = useNavigate(); const [pw, setPw] = useState(""); const [busy, setBusy] = useState(false);
  const del = async () => { if (!confirm("This permanently deletes your account and data. Continue?")) return; setBusy(true); try { await userApi.deleteAccount(pw); await logout(); toast.success("Account deleted"); nav("/"); } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); } };
  return (<div className="form-stack"><div><h2 className="settings__h is-danger">Delete Account</h2><p className="ui-muted-soft">This permanently removes your profile, jobs, applications and messages. This cannot be undone.</p></div><div className="narrow"><PasswordInput label="Confirm your password" value={pw} onChange={(e) => setPw(e.target.value)} /></div><Button variant="danger" loading={busy} onClick={del}><Trash2 size={16} />Delete my account</Button></div>);
};

const Settings = () => {
  const { user } = useAuth();
  const [sp, setSp] = useSearchParams();
  const tab = sp.get("tab") || "personal";
  return (
    <div className="stack"><PageBanner title="Account Settings" subtitle="Manage your account, security, notifications, and preferences." />
      <div className="settings">
        <Card className="settings__menu">{MENU.map(([k, label, I]) => <button type="button" key={k} onClick={() => setSp({ tab: k })} className={cn("settings__item", tab === k && "is-active", k === "delete" && "is-danger")}><I size={20} />{label}</button>)}</Card>
        <Card className="settings__panel">
          {tab === "personal" && <Personal />}
          {tab === "notifications" && <Notifications prefs={<Prefs title="Email & Notifications" sub="Choose what you want to be notified about." field="notificationPrefs" items={[["email", "Email notifications", "Important updates by email"], ["push", "Push notifications", "Alerts on your devices and inside Geeggle"], ["jobAlerts", "Job alerts", "New jobs matching your alerts"], ["messages", "Messages", "When someone sends you a message"], ["marketing", "Tips & offers", "Product news and promotions"]]} />} />}
          {tab === "security" && <Security />}
          {tab === "billing" && <Billing />}
          {tab === "privacy" && <Prefs title="Privacy & Visibility" sub="Control what others can see." field="privacy" items={user?.role === "employer" ? [["profileVisible", "Show company profile publicly", "Visible to talent"]] : [["profileVisible", "Public profile", "Appear in Find Talent and search"], ["showHourlyRate", "Show hourly rate", "Display your rate on your profile"], ["showOnlineStatus", "Show online status", "Green dot when available"]]} />}
          {tab === "delete" && <Delete />}
        </Card></div></div>
  );
};
export default Settings;
