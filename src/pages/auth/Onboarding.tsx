import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, Camera, Plus, Trash2, User as UserIcon } from "lucide-react";
import toast from "react-hot-toast";
import { Avatar, Button, Card, Input, Select, Stepper, TagInput, Textarea } from "@/components/ui";
import { CATEGORIES, EXPERIENCE_LEVELS, TALENT_TYPES, TIME_ZONES } from "@/constants";
import { homePathFor, useAuth } from "@/context/AuthContext";
import { userApi } from "@/services";
import { errMsg } from "@/lib/api";
import { cn } from "@/lib/utils";

const STEPS = ["Basic Info", "Skills & Experience", "Work Preferences", "Review & Finish"];

const Onboarding = () => {
  const { user, refresh } = useAuth();
  const nav = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [d, setD] = useState<any>({
    fullName: user?.fullName || "", role: user?.role === "employer" ? "employer" : "seeker", location: "", timeZone: TIME_ZONES[0], headline: "", about: "",
    companyName: "", skills: [], totalExperienceYears: 0, experienceLevel: "", workExperience: [], education: [], employmentTypes: [], category: "", hourlyRate: 0, languages: [],
  });
  const set = (k: string, v: any) => setD((s: any) => ({ ...s, [k]: v }));
  const isSeeker = d.role === "seeker";

  const uploadPhoto = async (f?: File) => {
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) return toast.error("Photo must be under 5MB");
    try { await userApi.uploadAvatar(f); await refresh(); toast.success("Photo uploaded"); } catch (e) { toast.error(errMsg(e)); }
  };

  const next = () => {
    if (step === 0 && (!d.fullName.trim() || !d.location.trim())) return toast.error("Full name and location are required");
    if (step === 1 && isSeeker && !d.skills.length) return toast.error("Add at least one skill");
    setStep((s) => Math.min(3, s + 1));
  };
  const finish = async () => {
    setBusy(true);
    try {
      const payload = { ...d, totalExperienceYears: Number(d.totalExperienceYears) || 0, hourlyRate: Number(d.hourlyRate) || 0 };
      await userApi.onboarding(payload); await refresh();
      toast.success("Profile created! Welcome to Geeggle");
      nav(d.role === "employer" ? "/employer/dashboard" : "/seeker/dashboard", { replace: true });
    } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };

  const addExp = () => set("workExperience", [...d.workExperience, { title: "", company: "", from: "", to: "", current: false }]);
  const upd = (key: "workExperience" | "education", i: number, k: string, v: any) => set(key, d[key].map((x: any, j: number) => (j === i ? { ...x, [k]: v } : x)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-brand-100/50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-1 text-3xl font-extrabold">Set up your profile</h1><p className="mb-6 text-ink-soft">A complete profile gets noticed faster.</p>
        <Card className="mb-5 p-5"><Stepper steps={STEPS} current={step} /></Card>
        <Card className="space-y-5 p-6">
          {step === 0 && (<>
            <div><span className="mb-2 block text-sm font-semibold">Role on Geeggle</span>
              <div className="grid gap-3 sm:grid-cols-2">{[["seeker", "Job Seeker", "I'm looking for work", UserIcon], ["employer", "Employer", "I want to hire talent", Briefcase]].map(([v, t, s, I]: any) => (
                <button key={v} type="button" onClick={() => set("role", v)} className={cn("flex items-center gap-3 rounded-xl border p-4 text-left", d.role === v ? "border-brand-500 bg-brand-50" : "border-slate-200")}><I className="h-7 w-7 text-brand-600" /><div><b>{t}</b><div className="text-xs text-ink-soft">{s}</div></div></button>))}</div></div>
            <div className="flex items-center gap-4"><Avatar src={user?.avatar} name={d.fullName} size={80} /><div><Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}><Camera className="h-4 w-4" />Upload photo</Button><p className="mt-1 text-xs text-ink-mute">JPG, PNG up to 5MB</p><input ref={fileRef} hidden type="file" accept="image/png,image/jpeg" onChange={(e) => uploadPhoto(e.target.files?.[0])} /></div></div>
            <Input label="Full Name" required value={d.fullName} onChange={(e) => set("fullName", e.target.value)} />
            {d.role === "employer" && <Input label="Company name" value={d.companyName} onChange={(e) => set("companyName", e.target.value)} />}
            <div className="grid gap-4 sm:grid-cols-2"><Input label="Location" required value={d.location} onChange={(e) => set("location", e.target.value)} placeholder="City, Country" /><Select label="Time Zone" value={d.timeZone} onChange={(e) => set("timeZone", e.target.value)} options={TIME_ZONES} /></div>
            <Textarea label={isSeeker ? "Headline / Bio" : "About your company"} maxChars={150} value={d.headline} onChange={(e) => set("headline", e.target.value)} placeholder={isSeeker ? "e.g. Full Stack Developer with 5+ years of experience" : "What does your company do?"} />
          </>)}
          {step === 1 && (isSeeker ? (<>
            <TagInput label="Skills" required value={d.skills} onChange={(v) => set("skills", v)} />
            <div className="grid gap-4 sm:grid-cols-2"><Input label="Total Experience (years)" type="number" min={0} value={d.totalExperienceYears} onChange={(e) => set("totalExperienceYears", e.target.value)} /><Select label="Experience Level" value={d.experienceLevel} onChange={(e) => set("experienceLevel", e.target.value)} placeholder="Select level" options={EXPERIENCE_LEVELS} /></div>
            <div><div className="mb-2 flex items-center justify-between"><b>Work Experience</b><Button type="button" size="sm" variant="soft" onClick={addExp}><Plus className="h-4 w-4" />Add</Button></div>
              {d.workExperience.map((w: any, i: number) => <div key={i} className="mb-3 grid gap-3 rounded-xl border border-slate-100 p-3 sm:grid-cols-2"><Input placeholder="Job title" value={w.title} onChange={(e) => upd("workExperience", i, "title", e.target.value)} /><Input placeholder="Company" value={w.company} onChange={(e) => upd("workExperience", i, "company", e.target.value)} /><Input placeholder="From (e.g. 2020)" value={w.from} onChange={(e) => upd("workExperience", i, "from", e.target.value)} /><div className="flex gap-2"><Input placeholder="To" value={w.to} onChange={(e) => upd("workExperience", i, "to", e.target.value)} className="flex-1" /><button type="button" onClick={() => set("workExperience", d.workExperience.filter((_: any, j: number) => j !== i))} className="text-red-500" aria-label="Remove"><Trash2 className="h-4 w-4" /></button></div></div>)}</div>
            <div><div className="mb-2 flex items-center justify-between"><b>Education</b><Button type="button" size="sm" variant="soft" onClick={() => set("education", [...d.education, { degree: "", school: "", from: "", to: "" }])}><Plus className="h-4 w-4" />Add</Button></div>
              {d.education.map((e: any, i: number) => <div key={i} className="mb-3 grid gap-3 rounded-xl border border-slate-100 p-3 sm:grid-cols-2"><Input placeholder="Degree" value={e.degree} onChange={(x) => upd("education", i, "degree", x.target.value)} /><Input placeholder="School" value={e.school} onChange={(x) => upd("education", i, "school", x.target.value)} /><Input placeholder="From" value={e.from} onChange={(x) => upd("education", i, "from", x.target.value)} /><div className="flex gap-2"><Input placeholder="To" value={e.to} onChange={(x) => upd("education", i, "to", x.target.value)} className="flex-1" /><button type="button" onClick={() => set("education", d.education.filter((_: any, j: number) => j !== i))} className="text-red-500" aria-label="Remove"><Trash2 className="h-4 w-4" /></button></div></div>)}</div>
          </>) : <p className="text-ink-soft">Employers can skip this step — you can add company details later from Company Profile.</p>)}
          {step === 2 && (<>
            {isSeeker ? (<>
              <div><span className="mb-2 block text-sm font-semibold">Employment types</span><div className="flex flex-wrap gap-2">{TALENT_TYPES.map((t) => <button type="button" key={t} onClick={() => set("employmentTypes", d.employmentTypes.includes(t) ? d.employmentTypes.filter((x: string) => x !== t) : [...d.employmentTypes, t])} className={cn("rounded-full border px-4 py-2 text-sm font-semibold", d.employmentTypes.includes(t) ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200")}>{t}</button>)}</div></div>
              <Select label="Main category" value={d.category} onChange={(e) => set("category", e.target.value)} placeholder="Select category" options={CATEGORIES.map((c) => c.name)} />
              <Input label="Hourly rate (USD)" type="number" min={0} value={d.hourlyRate} onChange={(e) => set("hourlyRate", e.target.value)} />
              <TagInput label="Languages" value={d.languages} onChange={(v) => set("languages", v)} placeholder="English, Hindi…" />
            </>) : <Select label="Hiring for (main category)" value={d.category} onChange={(e) => set("category", e.target.value)} placeholder="Select category" options={CATEGORIES.map((c) => c.name)} />}
          </>)}
          {step === 3 && (<div className="space-y-3 text-sm">
            <h2 className="text-xl font-extrabold">Review your details</h2>
            {[["Role", isSeeker ? "Job Seeker" : "Employer"], ["Name", d.fullName], ["Location", d.location], ["Time zone", d.timeZone], ["Headline", d.headline || "—"], ...(isSeeker ? [["Skills", d.skills.join(", ") || "—"], ["Experience", `${d.totalExperienceYears || 0} yrs · ${d.experienceLevel || "—"}`], ["Employment types", d.employmentTypes.join(", ") || "—"], ["Hourly rate", d.hourlyRate ? `$${d.hourlyRate}/hr` : "—"]] : [["Company", d.companyName || d.fullName]])].map(([k, v]) => <div key={k} className="flex justify-between border-b border-slate-100 py-2"><span className="text-ink-soft">{k}</span><b className="max-w-[60%] text-right">{v}</b></div>)}
          </div>)}
          <div className="flex justify-between pt-2">
            <Button type="button" variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
            {step < 3 ? <Button type="button" onClick={next}>Continue</Button> : <Button type="button" loading={busy} onClick={finish}>Finish & Go to Dashboard</Button>}
          </div>
        </Card>
        {user?.onboardingCompleted && <button onClick={() => nav(homePathFor(user))} className="mt-4 text-sm text-ink-soft">Skip</button>}
      </div>
    </div>
  );
};
export default Onboarding;
