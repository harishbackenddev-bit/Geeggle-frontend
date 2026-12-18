import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Briefcase, CalendarDays, Check, Clock, Home, Layers, MapPin, Share2, Wallet, ChevronRight, ArrowRight, Bookmark, Timer } from "lucide-react";
import toast from "react-hot-toast";
import { Button, CompanyLogo, Modal, PageLoader, SkillTags, Tabs, Textarea, VerifiedBadge } from "@/components/ui";
import { IconStat, JobRow, SaveButton } from "@/components/cards";
import { Panel } from "@/components/common";
import { useFetch } from "@/hooks/useFetch";
import { useAuth } from "@/context/AuthContext";
import { jobsApi, savedApi } from "@/services";
import { errMsg } from "@/lib/api";
import { cn, formatBudget, formatDate, timeAgo } from "@/lib/utils";

const List = ({ items }: { items?: string[] }) => <ul className="check-list">{items?.map((i) => <li key={i}><Check size={16} /><span>{i}</span></li>)}</ul>;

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
  if (!job) return <div className="container not-found"><h1>Job not found</h1><Link to="/jobs" className="link-btn">Back to jobs</Link></div>;

  const apply = async () => {
    if (!user) return nav("/login", { state: { from: `/jobs/${id}` } });
    if (user.role !== "seeker") return toast.error("Only job seekers can apply");
    setOpen(true);
  };
  const submit = async () => {
    setBusy(true);
    try { await jobsApi.apply(id, { coverLetter: cover }); toast.success("Application submitted"); setOpen(false); reload(); } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };
  const toggleSave = async () => { if (!user) return nav("/login"); try { const r = await savedApi.toggle("job", job._id); toast.success(r.data.message); reload(); } catch (e) { toast.error(errMsg(e)); } };

  return (
    <div className="container detail">
      <nav className="breadcrumb"><Link to="/"><Home size={16} /></Link><ChevronRight size={14} /><Link to="/jobs">Find Jobs</Link><ChevronRight size={14} /><span>{job.category}</span><ChevronRight size={14} /><b>{job.title}</b></nav>
      <div className="detail__grid">
        <div className="ui-card detail__main">
          <div className="detail__head">
            <CompanyLogo name={job.company?.name} logo={job.company?.logo} size={88} />
            <div className="detail__headtext">
              <h1>{job.title}</h1>
              <div className="detail__company">{job.company?.name}{job.company?.verified && <VerifiedBadge size={20} />}</div>
              <div className="meta-row meta-row--wide">
                <span><MapPin size={16} />{job.workMode === "Remote" ? "Remote" : job.location}</span>
                <span><Clock size={16} />{job.jobType}</span>
                <span><Wallet size={16} />{formatBudget(job)}</span>
                <span><CalendarDays size={16} />Posted {timeAgo(job.publishedAt || job.createdAt)}</span>
              </div>
            </div>
            <div className="detail__icons"><SaveButton kind="job" id={job._id} saved={job.saved} onChange={() => reload()} className="save-btn--bordered" />
              <button type="button" onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied"); }} className="save-btn save-btn--bordered" aria-label="Share"><Share2 size={20} /></button></div>
          </div>
          <Tabs className="detail__tabs" value={tab} onChange={setTab} items={[{ key: "details", label: "Job Details" }, { key: "company", label: "Company" }]} />
          {tab === "details" ? (
            <div className="detail__body">
              <section><h2>About the Job</h2><div className="rich-text" dangerouslySetInnerHTML={{ __html: job.description }} /></section>
              {!!job.responsibilities?.length && <section><h2>Key Responsibilities</h2><List items={job.responsibilities} /></section>}
              {!!job.requirements?.length && <section><h2>Requirements</h2><List items={job.requirements} /></section>}
              {!!job.skills?.length && <div className="detail__skills"><b>Skills</b><SkillTags skills={job.skills} max={12} /></div>}
            </div>
          ) : (
            <div className="detail__body"><h2>About {job.company?.name}</h2><p className="ui-muted-soft">{job.company?.about || "This employer has not added a company description yet."}</p>{job.company?.website && <a className="link-btn" href={job.company.website} target="_blank" rel="noreferrer noopener">{job.company.website}</a>}</div>
          )}
        </div>

        <aside className="stack">
          <div className="ui-card apply-card">
            <div className="apply-card__head">
              <div>
                <h3>Apply for this Job</h3><p>Send your application and get noticed by the employer.</p>
              </div>
              <img src="/assets/images/apply-job-img.webp" alt="Apply for this Job" />
            </div>
            <div className="apply-card__body">
              <Button className="apply__btn" full size="lg" onClick={apply} disabled={job.applied}>{job.applied ? "Already Applied" : <>Apply Now <ArrowRight size={16} /></>}</Button>
              <Button full variant="ghost" className="ui-btn--bordered apply-card__save" onClick={toggleSave}><Bookmark size={16} className={cn(job.saved && "is-filled")} />{job.saved ? "Saved" : "Save Job"}</Button>
              <div className="apply-card__stats">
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
              <div className="divided">{data.similar.map((j: any) => <JobRow key={j._id} job={j} action={<Link to={`/jobs/${j._id}`}><Button size="sm" variant="outline">View</Button></Link>} />)}</div>
            </Panel>
          )}
        </aside>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title={`Apply: ${job.title}`}>
        <Textarea label="Cover letter (optional)" maxChars={3000} value={cover} onChange={(e) => setCover(e.target.value)} placeholder="Tell the employer why you're a great fit…" />
        <div className="form-actions form-actions--end"><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button loading={busy} onClick={submit}>Submit Application</Button></div>
      </Modal>
    </div>
  );
};
export default JobDetail;
