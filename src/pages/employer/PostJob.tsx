import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Lightbulb } from "lucide-react";
import toast from "react-hot-toast";
import { Button, Card, FileDropzone, Input, RichTextEditor, Select, Stepper, TagInput } from "@/components/ui";
import { PageBanner } from "@/components/common";
import { CATEGORIES, CURRENCIES, EXPERIENCE_LEVELS, JOB_TYPES, PRICE_TYPES, WORK_MODES } from "@/constants";
import { employerApi, userApi, jobsApi } from "@/services";
import { errMsg } from "@/lib/api";
import { formatBudget } from "@/lib/utils";

const empty = { title: "", jobType: "Full-time", workMode: "Remote", projectDuration: "", category: "", location: "", experienceLevel: "", priceType: "Fixed", currency: "USD", budgetMin: "", budgetMax: "", description: "", responsibilities: [] as string[], requirements: [] as string[], skills: [] as string[] };

const PostJob = () => {
  const nav = useNavigate();
  const [sp] = useSearchParams();
  const editId = sp.get("edit");
  const [step, setStep] = useState(0);
  const [d, setD] = useState<any>(empty);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const set = (k: string, v: any) => setD((s: any) => ({ ...s, [k]: v }));

  useEffect(() => { if (editId) jobsApi.get(editId).then((r) => setD({ ...empty, ...r.data.data })).catch(() => toast.error("Could not load job")); }, [editId]);

  const validate = (s: number) => {
    if (s === 0 && (!d.title.trim() || !d.category)) { toast.error("Job title and category are required"); return false; }
    if (s === 0 && Number(d.budgetMax || 0) < Number(d.budgetMin || 0)) { toast.error("Maximum budget must be ≥ minimum"); return false; }
    return true;
  };

  const submit = async (status: "Draft" | "Active") => {
    setBusy(true);
    try {
      const attachments = [];
      for (const f of files) attachments.push((await userApi.upload(f)).data.data);
      const payload = { ...d, budgetMin: Number(d.budgetMin) || 0, budgetMax: Number(d.budgetMax || d.budgetMin) || 0, attachments: [...(d.attachments || []), ...attachments], status };
      ["_id", "createdAt", "updatedAt", "company", "employer", "views", "applicationsCount", "newApplications", "saved", "applied", "publishedAt", "__v"].forEach((k) => delete payload[k]);
      if (editId) await employerApi.updateJob(editId, payload); else await employerApi.createJob(payload);
      toast.success(status === "Draft" ? "Draft saved" : "Job posted!"); nav("/employer/jobs");
    } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };

  return (
    <div className="stack">
      <PageBanner title={editId ? "Edit Job" : "Post a Job"} subtitle="Tell us what you need and reach thousands of skilled professionals." />
      <Card className="stepper-card"><Stepper steps={["Job Details", "Requirements", "Review & Post"]} current={step} /></Card>
      <div className="split split--tips">
        <Card className="form-stack postjob-card">
          {step === 0 && (<>
            <Input label="Job Title" required value={d.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. WordPress Developer" />
            <div className="grid-2"><Select label="Job Type" value={d.jobType} onChange={(e) => set("jobType", e.target.value)} options={JOB_TYPES} /><Select label="Work Mode" value={d.workMode} onChange={(e) => set("workMode", e.target.value)} options={WORK_MODES} />
              <Select label="Category" required value={d.category} onChange={(e) => set("category", e.target.value)} placeholder="Select category" options={CATEGORIES.map((c) => c.name)} /><Input label="Project Duration" value={d.projectDuration} onChange={(e) => set("projectDuration", e.target.value)} placeholder="e.g. 1–3 months" />
              {d.workMode !== "Remote" && <Input label="Location" value={d.location} onChange={(e) => set("location", e.target.value)} />}</div>
            <div className="grid-4f"><Select label="Price type" value={d.priceType} onChange={(e) => set("priceType", e.target.value)} options={PRICE_TYPES} /><Select label="Currency" value={d.currency} onChange={(e) => set("currency", e.target.value)} options={CURRENCIES} /><Input label="Min budget" type="number" min={0} value={d.budgetMin} onChange={(e) => set("budgetMin", e.target.value)} /><Input label="Max budget" type="number" min={0} value={d.budgetMax} onChange={(e) => set("budgetMax", e.target.value)} /></div>
            <div><span className="ui-field__label">Job Description</span><RichTextEditor value={d.description} onChange={(v) => set("description", v)} /></div>
            <div><span className="ui-field__label">Attachments</span><FileDropzone files={files} onChange={setFiles} onError={(m) => toast.error(m)} /></div>
          </>)}
          {step === 1 && (<>
            <Select label="Experience Level" value={d.experienceLevel} onChange={(e) => set("experienceLevel", e.target.value)} placeholder="Any" options={EXPERIENCE_LEVELS} />
            <TagInput label="Required skills" value={d.skills} onChange={(v) => set("skills", v)} />
            <TagInput label="Key responsibilities" value={d.responsibilities} onChange={(v) => set("responsibilities", v)} placeholder="Type a responsibility and press Enter" />
            <TagInput label="Requirements" value={d.requirements} onChange={(v) => set("requirements", v)} placeholder="Type a requirement and press Enter" />
          </>)}
          {step === 2 && (<div><h2 className="auth-card__sub">{d.title}</h2><p className="ui-muted-soft">{d.category} · {d.jobType} · {d.workMode} · {formatBudget({ ...d, budgetMin: Number(d.budgetMin), budgetMax: Number(d.budgetMax || d.budgetMin) })}</p>
            <div className="rich-text" dangerouslySetInnerHTML={{ __html: d.description }} /><p className="review-line"><b>Skills:</b> {d.skills.join(", ") || "—"}</p><p className="review-line"><b>Attachments:</b> {files.length}</p></div>)}
          <div className="form-actions form-actions--between">
            <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
            <div className="form-actions__group"><Button variant="outline" loading={busy} onClick={() => validate(0) && submit("Draft")}>Save Draft</Button>
              {step < 2 ? <Button onClick={() => validate(step) && setStep(step + 1)}>Continue</Button> : <Button loading={busy} onClick={() => validate(0) && submit("Active")}>Post Job</Button>}</div>
          </div>
        </Card>
        <Card tint className="tips-card"><h3><Lightbulb size={20} />Tips for a great job post</h3><ul><li>Use a clear, specific title.</li><li>List must-have skills and the expected outcome.</li><li>Be upfront about budget and timeline.</li><li>Attach briefs or references if helpful.</li></ul></Card>
      </div>
    </div>
  );
};
export default PostJob;
