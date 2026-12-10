import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Briefcase, CalendarDays, Check, Clock, Home, Layers, MapPin, Share2, Wallet, ChevronRight, ArrowRight, Bookmark, Timer } from "lucide-react";
import toast from "react-hot-toast";
import { Button, CompanyLogo, Modal, PageLoader, SkillTags, Tabs, Textarea, VerifiedBadge } from "@/components/ui";
import { IconStat, JobRow, SaveButton } from "@/components/cards";
import { Panel } from "@/components/common";
import { useFetch } from "@/hooks/useFetch";
import { useAuth } from "@/context/AuthContext";
import { jobsApi } from "@/services";
import { errMsg } from "@/lib/api";
import { formatBudget, formatDate, timeAgo } from "@/lib/utils";

const List = ({ items }: { items?: string[] }) => <ul className="space-y-2">{items?.map((i) => <li key={i} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /><span>{i}</span></li>)}</ul>;

const JobDetail = () => {
  const { id = "" } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const { data, loading, reload } = useFetch<any>(() => jobsApi.get(id), [id]);
  const [tab, setTab] = useState("details");
  const [open, setOpen] = useState(false);
  const [cover, setCover] = useState("");
  const [busy, setBusy] = useState(false);
  if (loading && !data) return <PageLoader />;
  const job = data?.data;
  if (!job) return <div className="page-container py-20 text-center"><h1 className="text-2xl font-bold">Job not found</h1><Link to="/jobs" className="text-brand-700">Back to jobs</Link></div>;

  const apply = async () => {
    if (!user) return nav("/login", { state: { from: `/jobs/${id}` } });
    if (user.role !== "seeker") return toast.error("Only job seekers can apply");
    setOpen(true);
  };
  const submit = async () => {
    setBusy(true);
    try { await jobsApi.apply(id, { coverLetter: cover }); toast.success("Application submitted"); setOpen(false); reload(); } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };

  return (
    <div className="page-container py-6">
      <nav className="mb-4 flex items-center gap-2 text-sm text-ink-soft"><Link to="/"><Home className="h-4 w-4" /></Link><ChevronRight className="h-3.5 w-3.5" /><Link to="/jobs">Find Jobs</Link><ChevronRight className="h-3.5 w-3.5" /><span>{job.category}</span><ChevronRight className="h-3.5 w-3.5" /><b className="text-ink">{job.title}</b></nav>
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="card p-6">
          <div className="flex items-start gap-5">
            <CompanyLogo name={job.company?.name} logo={job.company?.logo} size={88} />
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl font-extrabold">{job.title}</h1>
              <div className="mt-1 flex items-center gap-1.5 text-lg text-ink-soft">{job.company?.name}{job.company?.verified && <VerifiedBadge className="h-5 w-5" />}</div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
                <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.workMode === "Remote" ? "Remote" : job.location}</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{job.jobType}</span>
                <span className="inline-flex items-center gap-1.5"><Wallet className="h-4 w-4" />{formatBudget(job)}</span>
                <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />Posted {timeAgo(job.publishedAt || job.createdAt)}</span>
              </div>
            </div>
            <div className="flex gap-2"><SaveButton kind="job" id={job._id} saved={job.saved} onChange={() => reload()} className="border border-slate-200" />
              <button onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied"); }} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200" aria-label="Share"><Share2 className="h-5 w-5" /></button></div>
          </div>
          <Tabs className="mt-6" value={tab} onChange={setTab} items={[{ key: "details", label: "Job Details" }, { key: "company", label: "Company" }]} />
          {tab === "details" ? (
            <div className="mt-6 space-y-6">
              <section><h2 className="mb-2 text-xl font-extrabold">About the Job</h2><div className="leading-relaxed text-ink-soft [&_li]:ml-5 [&_ul]:list-disc" dangerouslySetInnerHTML={{ __html: job.description }} /></section>
              {!!job.responsibilities?.length && <section><h2 className="mb-2 text-xl font-extrabold">Key Responsibilities</h2><List items={job.responsibilities} /></section>}
              {!!job.requirements?.length && <section><h2 className="mb-2 text-xl font-extrabold">Requirements</h2><List items={job.requirements} /></section>}
              {!!job.skills?.length && <div className="flex flex-wrap items-center gap-3 rounded-xl bg-brand-50 p-4"><b>Skills</b><SkillTags skills={job.skills} max={12} /></div>}
            </div>
          ) : (
            <div className="mt-6"><h2 className="mb-2 text-xl font-extrabold">About {job.company?.name}</h2><p className="text-ink-soft">{job.company?.about || "This employer has not added a company description yet."}</p>{job.company?.website && <a className="mt-3 inline-block font-semibold text-brand-700" href={job.company.website} target="_blank" rel="noreferrer noopener">{job.company.website}</a>}</div>
          )}
        </div>

        <aside className="space-y-5">
          <div className="card overflow-hidden">
            <div className="bg-gradient-to-r from-brand-50 to-brand-100 p-5"><h3 className="text-2xl font-extrabold">Apply for this Job</h3><p className="text-sm text-ink-soft">Send your application and get noticed by the employer.</p></div>
            <div className="p-5">
              <Button full size="lg" onClick={apply} disabled={job.applied}>{job.applied ? "Already Applied" : <>Apply Now <ArrowRight className="h-4 w-4" /></>}</Button>
              <Button full variant="ghost" className="mt-3 border border-slate-200" onClick={async () => { if (!user) return nav("/login"); const r = await (await import("@/services")).savedApi.toggle("job", job._id); toast.success(r.data.message); reload(); }}><Bookmark className={job.saved ? "h-4 w-4 fill-brand-600 text-brand-600" : "h-4 w-4"} />{job.saved ? "Saved" : "Save Job"}</Button>
              <div className="mt-4">
                <IconStat icon={<Briefcase />} label="Job Type" value={job.jobType} />
                <IconStat icon={<MapPin />} label="Location" value={job.workMode === "Remote" ? "Remote" : job.location} />
                <IconStat icon={<Clock />} label={job.priceType === "Hourly" ? "Hourly Rate" : job.priceType === "Monthly" ? "Monthly Budget" : "Budget"} value={formatBudget(job)} />
                {!!job.experienceYears && <IconStat icon={<Timer />} label="Experience" value={`${job.experienceYears}+ Years`} />}
                <IconStat icon={<Layers />} label="Category" value={job.category} />
                <IconStat icon={<CalendarDays />} label="Posted On" value={formatDate(job.publishedAt || job.createdAt)} />
              </div>
            </div>
          </div>
          {!!data?.similar?.length && (
            <Panel title="Similar Jobs" link="/jobs">
              <div className="divide-y divide-slate-100">{data.similar.map((j: any) => <JobRow key={j._id} job={j} action={<Link to={`/jobs/${j._id}`}><Button size="sm" variant="outline">View</Button></Link>} />)}</div>
            </Panel>
          )}
        </aside>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title={`Apply: ${job.title}`}>
        <Textarea label="Cover letter (optional)" maxChars={3000} value={cover} onChange={(e) => setCover(e.target.value)} placeholder="Tell the employer why you're a great fit…" />
        <div className="mt-4 flex justify-end gap-3"><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button loading={busy} onClick={submit}>Submit Application</Button></div>
      </Modal>
    </div>
  );
};
export default JobDetail;
