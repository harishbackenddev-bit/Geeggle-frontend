import { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Camera, ExternalLink, MapPin, Plus, Trash2, UserRound } from "lucide-react";
import toast from "react-hot-toast";
import { Avatar, Button, Card, Input, Select, Tabs, TagInput, Textarea, VerifiedBadge } from "@/components/ui";
import { CompletenessCard, PageBanner, Panel } from "@/components/common";
import { EXPERIENCE_LEVELS, TALENT_TYPES } from "@/constants";
import { useAuth } from "@/context/AuthContext";
import { useFetch } from "@/hooks/useFetch";
import { userApi } from "@/services";
import api, { errMsg } from "@/lib/api";

const TABS = [["basic", "Basic Information"], ["skills", "Skills & Expertise"], ["experience", "Work Experience"], ["portfolio", "Portfolio"], ["certs", "Certifications"]];

const MyProfile = () => {
  const { user, refresh, setUser } = useAuth();
  const [sp, setSp] = useSearchParams();
  const tab = sp.get("tab") || "basic";
  const [d, setD] = useState<any>({ ...user });
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { data: comp, reload } = useFetch<any>(() => api.get("/user/profile/completeness"), []);
  const set = (k: string, v: any) => setD((s: any) => ({ ...s, [k]: v }));
  const list = (k: string, i: number, f: string, v: any) => set(k, d[k].map((x: any, j: number) => (j === i ? { ...x, [f]: v } : x)));

  const save = async () => {
    setBusy(true);
    try { const r = await userApi.updateProfile({ fullName: d.fullName, headline: d.headline, about: d.about, location: d.location, employmentTypes: d.employmentTypes, skills: d.skills, totalExperienceYears: Number(d.totalExperienceYears) || 0, experienceLevel: d.experienceLevel, hourlyRate: Number(d.hourlyRate) || 0, workExperience: d.workExperience, portfolio: d.portfolio, certifications: d.certifications, education: d.education });
      setUser(r.data.data); toast.success("Profile saved"); reload(); } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };
  const photo = async (f?: File) => { if (!f) return; if (f.size > 5 * 1024 * 1024) return toast.error("Max 5MB"); try { await userApi.uploadAvatar(f); await refresh(); toast.success("Photo updated"); } catch (e) { toast.error(errMsg(e)); } };
  const c = comp?.data || { percent: 0, steps: {} };
  const tabKeys = ["basic", "skills", "experience", "portfolio", "certs"];

  return (
    <div className="space-y-5">
      <PageBanner title="Edit Profile" subtitle="Keep your profile updated to get better job opportunities." icon={<UserRound />} />
      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <Card>
          <Tabs value={tab} onChange={(k) => setSp({ tab: k })} items={TABS.map(([key, label]) => ({ key, label }))} />
          <div className="mt-6 space-y-5">
            {tab === "basic" && (<>
              <div className="flex items-center gap-4"><span className="relative"><Avatar src={user?.avatar} name={user?.fullName} size={88} /><button onClick={() => fileRef.current?.click()} className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-white" aria-label="Change photo"><Camera className="h-4 w-4" /></button></span><div><b className="text-lg">Update Profile Photo</b><p className="text-sm text-ink-soft">JPG, PNG up to 5MB. Recommended size 400 × 400 px.</p></div><input ref={fileRef} hidden type="file" accept="image/png,image/jpeg" onChange={(e) => photo(e.target.files?.[0])} /></div>
              <div className="grid gap-4 sm:grid-cols-2"><Input label="Full Name" required value={d.fullName || ""} onChange={(e) => set("fullName", e.target.value)} /><Input label="Headline" required value={d.headline || ""} onChange={(e) => set("headline", e.target.value)} /><Input label="Location" required value={d.location || ""} onChange={(e) => set("location", e.target.value)} icon={<MapPin className="h-4 w-4" />} />
                <div><span className="mb-1.5 block text-sm font-semibold">Employment Type</span><div className="flex flex-wrap gap-2">{TALENT_TYPES.map((t) => { const on = (d.employmentTypes || []).includes(t); return <button type="button" key={t} onClick={() => set("employmentTypes", on ? d.employmentTypes.filter((x: string) => x !== t) : [...(d.employmentTypes || []), t])} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${on ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200"}`}>{t}</button>; })}</div></div></div>
              <Textarea label="About Me" required maxChars={500} value={d.about || ""} onChange={(e) => set("about", e.target.value)} />
            </>)}
            {tab === "skills" && (<><TagInput label="Skills" value={d.skills || []} onChange={(v) => set("skills", v)} /><div className="grid gap-4 sm:grid-cols-3"><Input label="Experience (years)" type="number" min={0} value={d.totalExperienceYears || 0} onChange={(e) => set("totalExperienceYears", e.target.value)} /><Select label="Level" value={d.experienceLevel || ""} onChange={(e) => set("experienceLevel", e.target.value)} placeholder="Select" options={EXPERIENCE_LEVELS} /><Input label="Hourly rate ($)" type="number" min={0} value={d.hourlyRate || 0} onChange={(e) => set("hourlyRate", e.target.value)} /></div></>)}
            {tab === "experience" && (<>
              <div className="flex items-center justify-between"><b>Work Experience</b><Button size="sm" variant="soft" onClick={() => set("workExperience", [...(d.workExperience || []), { title: "", company: "", from: "", to: "", description: "" }])}><Plus className="h-4 w-4" />Add</Button></div>
              {(d.workExperience || []).map((w: any, i: number) => <div key={i} className="space-y-3 rounded-xl border border-slate-100 p-4"><div className="grid gap-3 sm:grid-cols-2"><Input placeholder="Job title" value={w.title || ""} onChange={(e) => list("workExperience", i, "title", e.target.value)} /><Input placeholder="Company" value={w.company || ""} onChange={(e) => list("workExperience", i, "company", e.target.value)} /><Input placeholder="From" value={w.from || ""} onChange={(e) => list("workExperience", i, "from", e.target.value)} /><Input placeholder="To" value={w.to || ""} onChange={(e) => list("workExperience", i, "to", e.target.value)} /></div><Textarea placeholder="Description" value={w.description || ""} onChange={(e) => list("workExperience", i, "description", e.target.value)} /><button onClick={() => set("workExperience", d.workExperience.filter((_: any, j: number) => j !== i))} className="inline-flex items-center gap-1 text-sm text-red-600"><Trash2 className="h-4 w-4" />Remove</button></div>)}
              <div className="flex items-center justify-between pt-3"><b>Education</b><Button size="sm" variant="soft" onClick={() => set("education", [...(d.education || []), { degree: "", school: "", from: "", to: "" }])}><Plus className="h-4 w-4" />Add</Button></div>
              {(d.education || []).map((e: any, i: number) => <div key={i} className="grid gap-3 rounded-xl border border-slate-100 p-4 sm:grid-cols-4"><Input placeholder="Degree" value={e.degree || ""} onChange={(x) => list("education", i, "degree", x.target.value)} /><Input placeholder="School" value={e.school || ""} onChange={(x) => list("education", i, "school", x.target.value)} /><Input placeholder="From" value={e.from || ""} onChange={(x) => list("education", i, "from", x.target.value)} /><div className="flex gap-2"><Input placeholder="To" value={e.to || ""} onChange={(x) => list("education", i, "to", x.target.value)} /><button onClick={() => set("education", d.education.filter((_: any, j: number) => j !== i))} className="text-red-500" aria-label="Remove"><Trash2 className="h-4 w-4" /></button></div></div>)}
            </>)}
            {tab === "portfolio" && (<>
              <div className="flex items-center justify-between"><b>Portfolio / Links</b><Button size="sm" variant="soft" onClick={() => set("portfolio", [...(d.portfolio || []), { title: "", url: "" }])}><Plus className="h-4 w-4" />Add</Button></div>
              {(d.portfolio || []).map((p: any, i: number) => <div key={i} className="grid gap-3 rounded-xl border border-slate-100 p-4 sm:grid-cols-[1fr_1fr_auto]"><Input placeholder="Project title" value={p.title || ""} onChange={(e) => list("portfolio", i, "title", e.target.value)} /><Input placeholder="https://…" value={p.url || ""} onChange={(e) => list("portfolio", i, "url", e.target.value)} /><button onClick={() => set("portfolio", d.portfolio.filter((_: any, j: number) => j !== i))} className="text-red-500" aria-label="Remove"><Trash2 className="h-4 w-4" /></button></div>)}
            </>)}
            {tab === "certs" && (<>
              <div className="flex items-center justify-between"><b>Certifications (optional)</b><Button size="sm" variant="soft" onClick={() => set("certifications", [...(d.certifications || []), { name: "", issuer: "", year: "" }])}><Plus className="h-4 w-4" />Add</Button></div>
              {(d.certifications || []).map((p: any, i: number) => <div key={i} className="grid gap-3 rounded-xl border border-slate-100 p-4 sm:grid-cols-[1fr_1fr_100px_auto]"><Input placeholder="Name" value={p.name || ""} onChange={(e) => list("certifications", i, "name", e.target.value)} /><Input placeholder="Issuer" value={p.issuer || ""} onChange={(e) => list("certifications", i, "issuer", e.target.value)} /><Input placeholder="Year" value={p.year || ""} onChange={(e) => list("certifications", i, "year", e.target.value)} /><button onClick={() => set("certifications", d.certifications.filter((_: any, j: number) => j !== i))} className="text-red-500" aria-label="Remove"><Trash2 className="h-4 w-4" /></button></div>)}
            </>)}
            <div className="flex gap-3 border-t border-slate-100 pt-5"><Button loading={busy} onClick={save}>Save Changes</Button><Button variant="ghost" onClick={() => setD({ ...user })}>Cancel</Button></div>
          </div>
        </Card>
        <div className="space-y-5">
          <Panel title="Profile Preview"><div className="text-center"><div className="flex justify-center"><Avatar src={user?.avatar} name={user?.fullName} size={88} /></div><h3 className="mt-3 flex items-center justify-center gap-1.5 text-xl font-extrabold">{user?.fullName}<VerifiedBadge className="h-5 w-5" /></h3><p className="text-sm text-ink-soft">{user?.headline}</p><p className="mt-1 inline-flex items-center gap-1 text-sm text-ink-soft"><MapPin className="h-3.5 w-3.5" />{user?.location}</p>
            <div className="mt-4 grid grid-cols-3 divide-x divide-slate-100 text-center"><div><b className="text-lg">{user?.totalExperienceYears || 0}+</b><div className="text-xs text-ink-soft">Years Exp.</div></div><div><b className="text-lg">{user?.projectsCount || 0}+</b><div className="text-xs text-ink-soft">Projects</div></div><div><b className="text-lg">{user?.rating || 0} ★</b><div className="text-xs text-ink-soft">Client Rating</div></div></div>
            <Link to={`/talent/${user?._id}`}><Button full variant="outline" className="mt-4">View Public Profile <ExternalLink className="h-4 w-4" /></Button></Link></div></Panel>
          <CompletenessCard percent={c.percent} onStep={(i) => setSp({ tab: tabKeys[i] })} steps={[{ label: "Basic Information", done: c.steps.basic }, { label: "Skills & Expertise", done: c.steps.skills }, { label: "Work Experience", done: c.steps.experience }, { label: "Portfolio / Links", done: c.steps.portfolio }, { label: "Certifications", done: c.steps.certifications, optional: true }]} />
        </div>
      </div>
    </div>
  );
};
export default MyProfile;
