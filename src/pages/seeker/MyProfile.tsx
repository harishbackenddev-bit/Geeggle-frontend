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
import { cn } from "@/lib/utils";
import PortfolioImage from "@/components/forms/PortfolioImage";

const TABS = [["basic", "Basic Information"], ["skills", "Skills & Expertise"], ["experience", "Work Experience"], ["portfolio", "Portfolio"], ["certs", "Certifications"]];

const RemoveBtn = ({ onClick }: { onClick: () => void }) => <button type="button" onClick={onClick} className="ui-icon-link ui-icon-link--danger" aria-label="Remove"><Trash2 size={16} /></button>;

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
    <div className="stack">
      <PageBanner title="Edit Profile" subtitle="Keep your profile updated to get better job opportunities." icon={<UserRound />} />
      <div className="split split--side">
        <Card>
          <Tabs value={tab} onChange={(k) => setSp({ tab: k })} items={TABS.map(([key, label]) => ({ key, label }))} />
          <div className="form-stack profile-form">
            {tab === "basic" && (<>
              <div className="photo-row"><span className="photo-row__avatar"><Avatar src={user?.avatar} name={user?.fullName} size={88} /><button type="button" onClick={() => fileRef.current?.click()} className="photo-row__btn" aria-label="Change photo"><Camera size={16} /></button></span><div><b className="photo-row__title">Update Profile Photo</b><p className="ui-muted-soft">JPG, PNG up to 5MB. Recommended size 400 × 400 px.</p></div><input ref={fileRef} hidden type="file" accept="image/png,image/jpeg" onChange={(e) => photo(e.target.files?.[0])} /></div>
              <div className="grid-2"><Input label="Full Name" required value={d.fullName || ""} onChange={(e) => set("fullName", e.target.value)} /><Input label="Headline" required value={d.headline || ""} onChange={(e) => set("headline", e.target.value)} /><Input label="Location" required value={d.location || ""} onChange={(e) => set("location", e.target.value)} icon={<MapPin size={16} />} />
                <div><span className="ui-field__label">Employment Type</span><div className="chip-row">{TALENT_TYPES.map((t) => { const on = (d.employmentTypes || []).includes(t); return <button type="button" key={t} onClick={() => set("employmentTypes", on ? d.employmentTypes.filter((x: string) => x !== t) : [...(d.employmentTypes || []), t])} className={cn("chip chip--sm", on && "is-active")}>{t}</button>; })}</div></div></div>
              <Textarea label="About Me" required maxChars={500} value={d.about || ""} onChange={(e) => set("about", e.target.value)} />
            </>)}
            {tab === "skills" && (<><TagInput label="Skills" value={d.skills || []} onChange={(v) => set("skills", v)} /><div className="grid-3"><Input label="Experience (years)" type="number" min={0} value={d.totalExperienceYears || 0} onChange={(e) => set("totalExperienceYears", e.target.value)} /><Select label="Level" value={d.experienceLevel || ""} onChange={(e) => set("experienceLevel", e.target.value)} placeholder="Select" options={EXPERIENCE_LEVELS} /><Input label="Hourly rate ($)" type="number" min={0} value={d.hourlyRate || 0} onChange={(e) => set("hourlyRate", e.target.value)} /></div></>)}
            {tab === "experience" && (<>
              <div className="repeat-head"><b>Work Experience</b><Button size="sm" variant="soft" onClick={() => set("workExperience", [...(d.workExperience || []), { title: "", company: "", from: "", to: "", description: "" }])}><Plus size={16} />Add</Button></div>
              {!(d.workExperience || []).length && <p className="ui-nodata">No work experience added</p>}
              {(d.workExperience || []).map((w: any, i: number) => <div key={i} className="repeat-item repeat-item--block"><div className="grid-2"><Input placeholder="Job title" value={w.title || ""} onChange={(e) => list("workExperience", i, "title", e.target.value)} /><Input placeholder="Company" value={w.company || ""} onChange={(e) => list("workExperience", i, "company", e.target.value)} /><Input placeholder="From" value={w.from || ""} onChange={(e) => list("workExperience", i, "from", e.target.value)} /><Input placeholder="To" value={w.to || ""} onChange={(e) => list("workExperience", i, "to", e.target.value)} /></div><Textarea placeholder="Description" value={w.description || ""} onChange={(e) => list("workExperience", i, "description", e.target.value)} /><button type="button" onClick={() => set("workExperience", d.workExperience.filter((_: any, j: number) => j !== i))} className="remove-link"><Trash2 size={16} />Remove</button></div>)}
              <div className="repeat-head"><b>Education</b><Button size="sm" variant="soft" onClick={() => set("education", [...(d.education || []), { degree: "", school: "", from: "", to: "" }])}><Plus size={16} />Add</Button></div>
              {!(d.education || []).length && <p className="ui-nodata">No education added</p>}
              {(d.education || []).map((e: any, i: number) => <div key={i} className="repeat-item repeat-item--4"><Input placeholder="Degree" value={e.degree || ""} onChange={(x) => list("education", i, "degree", x.target.value)} /><Input placeholder="School" value={e.school || ""} onChange={(x) => list("education", i, "school", x.target.value)} /><Input placeholder="From" value={e.from || ""} onChange={(x) => list("education", i, "from", x.target.value)} /><div className="repeat-item__to"><Input placeholder="To" value={e.to || ""} onChange={(x) => list("education", i, "to", x.target.value)} /><RemoveBtn onClick={() => set("education", d.education.filter((_: any, j: number) => j !== i))} /></div></div>)}
            </>)}
            {tab === "portfolio" && (<>
              <div className="repeat-head"><b>Portfolio / Links</b><Button size="sm" variant="soft" onClick={() => set("portfolio", [...(d.portfolio || []), { title: "", url: "" }])}><Plus size={16} />Add</Button></div>
              {!(d.portfolio || []).length && <p className="ui-nodata">No portfolio items added</p>}
              {(d.portfolio || []).map((p: any, i: number) => <div key={i} className="repeat-item repeat-item--portfolio"><Input placeholder="Project title" value={p.title || ""} onChange={(e) => list("portfolio", i, "title", e.target.value)} /><Input placeholder="https://…" value={p.url || ""} onChange={(e) => list("portfolio", i, "url", e.target.value)} /><RemoveBtn onClick={() => set("portfolio", d.portfolio.filter((_: any, j: number) => j !== i))} /></div>)}
           {(d.portfolio || []).map((p: any, i: number) => <div key={p._id || i} className="repeat-item repeat-item--portfolio"><PortfolioImage value={p.image} onChange={(url) => list("portfolio", i, "image", url)} /><Input placeholder="Project title" value={p.title || ""} onChange={(e) => list("portfolio", i, "title", e.target.value)} /><Input placeholder="Project link (optional) https://…" value={p.url || ""} onChange={(e) => list("portfolio", i, "url", e.target.value)} /><RemoveBtn onClick={() => set("portfolio", d.portfolio.filter((_: any, j: number) => j !== i))} /></div>)}
            </>)}
            {tab === "certs" && (<>
              <div className="repeat-head"><b>Certifications (optional)</b><Button size="sm" variant="soft" onClick={() => set("certifications", [...(d.certifications || []), { name: "", issuer: "", year: "" }])}><Plus size={16} />Add</Button></div>
              {!(d.certifications || []).length && <p className="ui-nodata">No certifications added</p>}
              {(d.certifications || []).map((p: any, i: number) => <div key={i} className="repeat-item repeat-item--certs"><Input placeholder="Name" value={p.name || ""} onChange={(e) => list("certifications", i, "name", e.target.value)} /><Input placeholder="Issuer" value={p.issuer || ""} onChange={(e) => list("certifications", i, "issuer", e.target.value)} /><Input placeholder="Year" value={p.year || ""} onChange={(e) => list("certifications", i, "year", e.target.value)} /><RemoveBtn onClick={() => set("certifications", d.certifications.filter((_: any, j: number) => j !== i))} /></div>)}
            </>)}
            <div className="form-actions"><Button loading={busy} onClick={save}>Save Changes</Button><Button variant="ghost" onClick={() => setD({ ...user })}>Cancel</Button></div>
          </div>
        </Card>
        <div className="stack">
          <Panel title="Profile Preview"><div className="preview"><div className="preview__avatar"><Avatar src={user?.avatar} name={user?.fullName} size={88} /></div><h3 className="preview__name">{user?.fullName}<VerifiedBadge size={20} /></h3><p className="ui-muted-soft">{user?.headline}</p>{user?.location && <p className="ui-muted-soft preview__loc"><MapPin size={14} />{user.location}</p>}
            <div className="preview__stats"><div><b>{user?.totalExperienceYears || 0}+</b><span>Years Exp.</span></div><div><b>{user?.projectsCount || 0}+</b><span>Projects</span></div><div><b>{user?.rating || 0} ★</b><span>Client Rating</span></div></div>
            <Link to={`/talent/${user?._id}`}><Button full variant="outline">View Public Profile <ExternalLink size={16} /></Button></Link></div></Panel>
          <CompletenessCard percent={c.percent} onStep={(i) => setSp({ tab: tabKeys[i] })} steps={[{ label: "Basic Information", done: c.steps.basic }, { label: "Skills & Expertise", done: c.steps.skills }, { label: "Work Experience", done: c.steps.experience }, { label: "Portfolio / Links", done: c.steps.portfolio }, { label: "Certifications", done: c.steps.certifications, optional: true }]} />
        </div>
      </div>
    </div>
  );
};
export default MyProfile;
