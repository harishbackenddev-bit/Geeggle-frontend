import { FormEvent, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CreditCard, Eye, Laptop, Lock, Mail, Monitor, ShieldCheck, Smartphone, Trash2, User, CheckCircle2, Camera } from "lucide-react";
import toast from "react-hot-toast";
import { Avatar, Badge, Button, Card, Input, Modal, PasswordInput, Select, Textarea, Toggle } from "@/components/ui";
import { PageBanner } from "@/components/common";
import { TIME_ZONES } from "@/constants";
import { useAuth } from "@/context/AuthContext";
import { useFetch } from "@/hooks/useFetch";
import { userApi } from "@/services";
import { errMsg } from "@/lib/api";
import { cn, formatDate } from "@/lib/utils";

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
    <form onSubmit={save} className="space-y-5">
      <div><h2 className="text-2xl font-extrabold">Personal Information</h2><p className="text-ink-soft">Update your personal details and contact information.</p></div>
      <div className="flex items-center gap-4"><span className="relative"><Avatar src={user?.avatar} name={user?.fullName} size={84} /><span className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white"><Camera className="h-3.5 w-3.5" /></span></span>
        <div><b>Profile Photo</b><p className="text-xs text-ink-soft">JPG, PNG up to 5MB. Recommended size 400 × 400 px.</p><div className="mt-2 flex gap-2"><Button type="button" size="sm" variant="outline" onClick={() => ref.current?.click()}>Change Photo</Button><Button type="button" size="sm" variant="ghost" className="border border-slate-200" onClick={async () => { await userApi.updateProfile({}); toast("Remove is not available yet"); }}>Remove</Button></div><input hidden ref={ref} type="file" accept="image/png,image/jpeg" onChange={(e) => photo(e.target.files?.[0])} /></div></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Full Name" required value={d.fullName} onChange={(e) => set("fullName", e.target.value)} /><Input label="Headline" value={d.headline} onChange={(e) => set("headline", e.target.value)} />
        <Input label="Email Address" disabled value={user?.email || ""} right={user?.emailVerified ? <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-700"><CheckCircle2 className="h-4 w-4" />Verified</span> : <span className="text-xs text-amber-600">Unverified</span>} />
        <Input label="Phone Number" value={d.phone} onChange={(e) => set("phone", e.target.value)} /><Input label="Location" value={d.location} onChange={(e) => set("location", e.target.value)} /><Select label="Time Zone" value={d.timeZone} onChange={(e) => set("timeZone", e.target.value)} options={TIME_ZONES} />
      </div>
      <Textarea label="About Me" maxChars={500} value={d.about} onChange={(e) => set("about", e.target.value)} />
      <div className="flex gap-3 border-t border-slate-100 pt-5"><Button loading={busy}>Save Changes</Button><Button type="button" variant="ghost" onClick={() => setD({ fullName: user?.fullName || "", headline: user?.headline || "", phone: user?.phone || "", location: user?.location || "", timeZone: user?.timeZone || TIME_ZONES[0], about: user?.about || "" })}>Cancel</Button></div>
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
  return (<div><h2 className="text-2xl font-extrabold">{title}</h2><p className="mb-4 text-ink-soft">{sub}</p><div className="divide-y divide-slate-100">{items.map(([k, t, s]) => <div key={k} className="flex items-center gap-4 py-4"><div className="flex-1"><b>{t}</b><p className="text-sm text-ink-soft">{s}</p></div><Toggle checked={!!vals[k]} onChange={(v) => toggle(k, v)} label={t} /></div>)}</div></div>);
};

const Security = () => {
  const { user, setUser } = useAuth();
  const { data, reload } = useFetch<any>(() => userApi.sessions(), []);
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });
  const [busy, setBusy] = useState(false);
  const change = async (e: FormEvent) => { e.preventDefault(); setBusy(true); try { await userApi.changePassword(pw); toast.success("Password changed"); setOpen(false); setPw({ currentPassword: "", newPassword: "" }); } catch (er) { toast.error(errMsg(er)); } finally { setBusy(false); } };
  const two = async (v: boolean) => { try { await userApi.twoFactor(v); setUser({ ...user!, twoFactorEnabled: v }); toast.success(v ? "2FA enabled" : "2FA disabled"); } catch (e) { toast.error(errMsg(e)); } };
  const icon = (d: string) => d === "Phone" ? Smartphone : d === "Tablet" ? Monitor : Laptop;
  const Row = ({ I, title, sub, children }: any) => <div className="rounded-xl2 border border-slate-100 p-5"><div className="flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><I className="h-6 w-6" /></span><div className="flex-1"><b className="text-lg">{title}</b><p className="text-sm text-ink-soft">{sub}</p></div>{children}</div></div>;
  return (
    <div className="space-y-4">
      <div><h2 className="text-2xl font-extrabold">Security & Login</h2><p className="text-ink-soft">Keep your account safe and secure.</p></div>
      <Row I={Lock} title="Change Password" sub="Update your password to keep your account secure."><Button variant="outline" onClick={() => setOpen(true)}>Change Password</Button></Row>
      <div className="rounded-xl2 border border-slate-100 p-5"><div className="flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Smartphone className="h-6 w-6" /></span><div className="flex-1"><b className="text-lg">Two-Factor Authentication (2FA)</b><p className="text-sm text-ink-soft">Add an extra layer of security to your account.</p></div><Toggle checked={!!user?.twoFactorEnabled} onChange={two} label="2FA" /></div>
        {user?.twoFactorEnabled && <div className="mt-3 flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold"><CheckCircle2 className="h-5 w-5 text-brand-600" />Two-factor authentication is enabled. A code is emailed at each login.</div>}</div>
      <div className="rounded-xl2 border border-slate-100 p-5"><div className="mb-3 flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Laptop className="h-6 w-6" /></span><div><b className="text-lg">Login Sessions</b><p className="text-sm text-ink-soft">Manage and review your active login sessions.</p></div></div>
        <ul className="divide-y divide-slate-100">{data?.data?.map((s: any) => { const I = icon(s.device); return (
          <li key={s._id} className="flex items-center gap-4 py-3"><I className="h-6 w-6 text-ink-soft" /><div className="flex-1"><b>{s.device} – {s.os}</b><div className="text-xs text-ink-soft">{s.current ? `Current session · ${s.browser} on ${s.os}` : `Last active: ${formatDate(s.lastActiveAt, { month: "short", day: "numeric", year: "numeric" })}`}</div></div>
            {s.current ? <Badge>Active</Badge> : <Button size="sm" variant="ghost" className="border border-slate-200" onClick={async () => { await userApi.revokeSession(s._id); toast.success("Signed out"); reload(); }}>Sign Out</Button>}</li>); })}</ul></div>
      <Modal open={open} onClose={() => setOpen(false)} title="Change password"><form onSubmit={change} className="space-y-4"><PasswordInput label="Current password" required value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /><PasswordInput label="New password" minLength={8} required value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /><div className="flex justify-end gap-3"><Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button loading={busy}>Update</Button></div></form></Modal>
    </div>
  );
};

const Billing = () => (<div><h2 className="text-2xl font-extrabold">Payment & Billing</h2><p className="mb-4 text-ink-soft">Manage your plan and payment methods.</p><Card tint className="flex items-center justify-between"><div><b className="text-lg">Current plan: Free</b><p className="text-sm text-ink-soft">Upgrade to Pro for more visibility and priority support.</p></div><Button onClick={() => toast("Connect a payment provider (Stripe/Razorpay) to enable billing")}>Upgrade</Button></Card></div>);

const Delete = () => {
  const { logout } = useAuth(); const nav = useNavigate(); const [pw, setPw] = useState(""); const [busy, setBusy] = useState(false);
  const del = async () => { if (!confirm("This permanently deletes your account and data. Continue?")) return; setBusy(true); try { await userApi.deleteAccount(pw); await logout(); toast.success("Account deleted"); nav("/"); } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); } };
  return (<div className="space-y-4"><div><h2 className="text-2xl font-extrabold text-red-600">Delete Account</h2><p className="text-ink-soft">This permanently removes your profile, jobs, applications and messages. This cannot be undone.</p></div><div className="max-w-sm"><PasswordInput label="Confirm your password" value={pw} onChange={(e) => setPw(e.target.value)} /></div><Button variant="danger" loading={busy} onClick={del}><Trash2 className="h-4 w-4" />Delete my account</Button></div>);
};

const Settings = () => {
  const { user } = useAuth();
  const [sp, setSp] = useSearchParams();
  const tab = sp.get("tab") || "personal";
  return (
    <div className="space-y-5"><PageBanner title="Account Settings" subtitle="Manage your account, security, notifications, and preferences." />
      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <Card className="h-fit p-3">{MENU.map(([k, label, I]) => <button key={k} onClick={() => setSp({ tab: k })} className={cn("flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold", tab === k ? "bg-brand-50 text-brand-700" : k === "delete" ? "text-red-600 hover:bg-red-50" : "hover:bg-slate-50")}><I className="h-5 w-5" />{label}</button>)}</Card>
        <Card className="p-6">
          {tab === "personal" && <Personal />}
          {tab === "notifications" && <Prefs title="Email & Notifications" sub="Choose what you want to be notified about." field="notificationPrefs" items={[["email", "Email notifications", "Important updates by email"], ["push", "In-app notifications", "Alerts inside Geeggle"], ["jobAlerts", "Job alerts", "New jobs matching your alerts"], ["messages", "Messages", "When someone sends you a message"], ["marketing", "Tips & offers", "Product news and promotions"]]} />}
          {tab === "security" && <Security />}
          {tab === "billing" && <Billing />}
          {tab === "privacy" && <Prefs title="Privacy & Visibility" sub="Control what others can see." field="privacy" items={user?.role === "employer" ? [["profileVisible", "Show company profile publicly", "Visible to talent"]] : [["profileVisible", "Public profile", "Appear in Find Talent and search"], ["showHourlyRate", "Show hourly rate", "Display your rate on your profile"], ["showOnlineStatus", "Show online status", "Green dot when available"]]} />}
          {tab === "delete" && <Delete />}
        </Card></div></div>
  );
};
export default Settings;
