import { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bookmark, Briefcase, CalendarDays, Clock, Heart, MapPin, MessageCircle, Wallet } from "lucide-react";
import toast from "react-hot-toast";
import { Avatar, Button, CompanyLogo, PricePill, Rating, SkillTags, VerifiedBadge, StatusBadge, StatusTracker } from "@/components/ui";
import type { TrackState } from "@/components/ui";
import { APPLICATION_STEPS } from "@/constants";
import { cn, formatBudget, formatDate, timeAgo } from "@/lib/utils";
import { savedApi } from "@/services";
import { useAuth } from "@/context/AuthContext";
import { errMsg } from "@/lib/api";
import type { Application, Job, User } from "@/types";

/** Bookmark / heart toggle that talks to /saved/toggle and redirects guests to login */
export const SaveButton = ({ kind, id, saved, onChange, heart, className, plain, children }: { kind: "job" | "talent"; id: string; saved?: boolean; onChange?: (s: boolean) => void; heart?: boolean; className?: string; plain?: boolean; children?: ReactNode }) => {
  const { isAuthenticated } = useAuth();
  const nav = useNavigate();
  const Icon = heart ? Heart : Bookmark;
  const click = async (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    if (!isAuthenticated) return nav("/login");
    try { const r = await savedApi.toggle(kind, id); onChange?.(r.data.data.saved); toast.success(r.data.message); } catch (er) { toast.error(errMsg(er)); }
  };
  if (plain) return <button type="button" onClick={click} aria-label="Save" className={cn(className, saved && "saved")}>{children ?? (saved ? "♣" : "♧")}</button>;
  return <button onClick={click} aria-label="Save" className={cn("save-btn", saved && "is-saved", className)}><Icon size={20} /></button>;
};

export const JobMeta = ({ job }: { job: Pick<Job, "workMode" | "location" | "jobType" | "priceType" | "budgetMin" | "budgetMax" | "currency"> }) => (
  <div className="meta-row">
    <span><MapPin size={16} />{job.workMode === "Remote" ? "Remote" : job.location || job.workMode}</span>
    <span><Clock size={16} />{job.jobType}</span>
    <span><Wallet size={16} />{formatBudget(job)}</span>
  </div>
);

/** Compact row used in "Recommended Jobs", "Similar Jobs", dashboards */
export const JobRow = ({ job, action }: { job: Job; action?: ReactNode }) => (
  <div className="job-row">
    <CompanyLogo name={job.company?.name} logo={job.company?.logo} size={44} />
    <div className="job-row__body">
      <Link to={`/jobs/${job._id}`} className="job-row__title">{job.title}</Link>
      <div className="job-row__company">{job.company?.name}{job.company?.verified && <VerifiedBadge size={14} />}</div>
      <div className="job-row__meta">{job.workMode} · {job.priceType === "Fixed" ? "Fixed Price" : job.jobType} · {formatBudget(job)}</div>
    </div>
    {action}
  </div>
);

/** Find Talent result card */
export const TalentCard = ({ talent, onSaved }: { talent: User; onSaved?: (s: boolean) => void }) => (
  <div className="talent-card ui-card">
    <Link to={`/talent/${talent._id}`}><Avatar src={talent.avatar} name={talent.fullName} size={96} square online={talent.availability === "available"} /></Link>
    <div className="talent-card__body">
      <Link to={`/talent/${talent._id}`} className="talent-card__name">{talent.fullName}{talent.emailVerified && <VerifiedBadge size={20} />}</Link>
      <div className="ui-muted-soft">{talent.headline}</div>
      <div className="meta-row">
        {talent.country && <span><MapPin size={16} />{talent.country}</span>}
        {!!talent.totalExperienceYears && <span>· {talent.totalExperienceYears}+ Years</span>}
      </div>
      {!!talent.reviewsCount && <div className="talent-card__rating"><Rating value={talent.rating} count={talent.reviewsCount} /></div>}
    </div>
    <div className="talent-card__skills"><SkillTags skills={talent.skills} max={5} size="sm" /></div>
    <div className="talent-card__side">
      {!!talent.hourlyRate && <div className="talent-card__rate">${talent.hourlyRate} <span>/ hr</span></div>}
      <div className="talent-card__actions">
        <SaveButton kind="talent" id={talent._id} saved={talent.saved} onChange={onSaved} heart />
        <Link to={`/talent/${talent._id}`}><Button variant="outline" size="sm">View Profile</Button></Link>
      </div>
    </div>
  </div>
);

export const MessageButton = ({ userId, children = "Message", variant = "outline", size = "sm", jobId, className }: { userId: string; children?: ReactNode; variant?: "outline" | "soft" | "primary"; size?: "sm" | "md"; jobId?: string; className?: string }) => {
  const nav = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const go = async () => {
    if (!isAuthenticated) return nav("/");
    if (user?._id === userId) return;
    try { const r = await (await import("@/services")).chatApi.start({ to: userId, jobId }); nav(`/messages?c=${r.data.data._id}`); } catch (e) { toast.error(errMsg(e)); }
  };
  if (className) return <button type="button" className={className} onClick={go}>{children}</button>;
  return <Button variant={variant} size={size} onClick={go}><MessageCircle size={16} />{children}</Button>;
};

/** My Applications row with step tracker */
export const ApplicationRow = ({ app }: { app: Application }) => {
  const status = app.displayStatus || app.status;
  const order = ["Applied", "In Review", "Interview", "Offered"];
  const norm = status === "Shortlisted" ? "In Review" : status === "Hired" ? "Offered" : status;
  const idx = order.indexOf(norm);
  const steps = APPLICATION_STEPS.map((label, i) => {
    let state: TrackState = "pending";
    if (status === "Rejected") state = i < 2 ? "done" : i === 2 ? "failed" : "pending";
    else if (status === "Closed") state = i < 2 ? "done" : "pending";
    else if (i < idx || (status === "Hired" && i === 3) || (status === "Offered" && i === 3)) state = "done";
    else if (i === idx) state = "current";
    return { label, state };
  });
  return (
    <div className="app-row">
      <div className="app-row__job">
        <CompanyLogo name={app.job?.company?.name} logo={app.job?.company?.logo} size={48} />
        <div className="app-row__text">
          <div className="app-row__title">{app.job?.title}</div>
          <div className="ui-muted-soft app-row__company">{app.job?.company?.name}</div>
          <div className="app-row__date"><CalendarDays size={14} />Applied on {formatDate(app.createdAt)}</div>
        </div>
      </div>
      <div className="app-row__status"><StatusBadge status={status} /></div>
      <div className="app-row__tracker"><StatusTracker steps={steps} /></div>
      <Link to={`/jobs/${app.job?._id}`}><Button variant="outline" size="sm">View Details</Button></Link>
    </div>
  );
};

export const IconStat = ({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) => (
  <div className="icon-stat">
    <span className="icon-stat__label">{icon}{label}</span><b>{value}</b>
  </div>
);
export const BriefIcon = Briefcase;
