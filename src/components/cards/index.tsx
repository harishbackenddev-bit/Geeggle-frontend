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
  return <button onClick={click} aria-label="Save" className={cn("flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition hover:bg-brand-50", className)}><Icon className={cn("h-5 w-5", saved && "fill-brand-600 text-brand-600")} /></button>;
};

export const JobMeta = ({ job }: { job: Pick<Job, "workMode" | "location" | "jobType" | "priceType" | "budgetMin" | "budgetMax" | "currency"> }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
    <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.workMode === "Remote" ? "Remote" : job.location || job.workMode}</span>
    <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{job.jobType}</span>
    <span className="inline-flex items-center gap-1.5"><Wallet className="h-4 w-4" />{formatBudget(job)}</span>
  </div>
);

/** Find Jobs result card */
export const JobCard = ({ job, onSaved }: { job: Job; onSaved?: (s: boolean) => void }) => (
  <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
    <CompanyLogo name={job.company?.name} logo={job.company?.logo} size={56} />
    <div className="min-w-0 flex-1">
      <Link to={`/jobs/${job._id}`} className="text-lg font-extrabold hover:text-brand-700">{job.title}</Link>
      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
        <span className="inline-flex items-center gap-1">{job.company?.name}{job.company?.verified && <VerifiedBadge />}</span>
        <span>·</span><span>{job.workMode === "Remote" ? "Remote" : job.location}</span><span>·</span><span>Posted {timeAgo(job.publishedAt || job.createdAt)}</span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-ink-soft" dangerouslySetInnerHTML={{ __html: job.description.replace(/<[^>]+>/g, " ") }} />
      <div className="mt-3"><SkillTags skills={job.skills} /></div>
    </div>
    <div className="flex shrink-0 flex-row items-center justify-between gap-3 sm:flex-col sm:items-end">
      <div className="text-right"><PricePill>{formatBudget(job)}</PricePill><div className="mt-1 text-xs text-ink-mute">{job.priceType}</div></div>
      <div className="flex items-center gap-1">
        <Link to={`/jobs/${job._id}`}><Button size="sm" variant={job.applied ? "soft" : "primary"}>{job.applied ? "Applied" : "Apply Now"}</Button></Link>
        <SaveButton kind="job" id={job._id} saved={job.saved} onChange={onSaved} />
      </div>
    </div>
  </div>
);

/** Compact row used in "Latest Jobs & Gigs", "Recommended Jobs", "Similar Jobs" */
export const JobRow = ({ job, action }: { job: Job; action?: ReactNode }) => (
  <div className="flex items-center gap-3 py-3">
    <CompanyLogo name={job.company?.name} logo={job.company?.logo} size={44} />
    <div className="min-w-0 flex-1">
      <Link to={`/jobs/${job._id}`} className="block truncate font-bold hover:text-brand-700">{job.title}</Link>
      <div className="flex items-center gap-1 text-xs text-ink-soft">{job.company?.name}{job.company?.verified && <VerifiedBadge className="h-3.5 w-3.5" />}</div>
      <div className="mt-1 text-xs text-ink-soft">{job.workMode} · {job.priceType === "Fixed" ? "Fixed Price" : job.jobType} · {formatBudget(job)}</div>
    </div>
    {action}
  </div>
);

/** Find Talent result card */
export const TalentCard = ({ talent, onSaved }: { talent: User; onSaved?: (s: boolean) => void }) => (
  <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
    <Link to={`/talent/${talent._id}`}><Avatar src={talent.avatar} name={talent.fullName} size={96} square online={talent.availability === "available"} /></Link>
    <div className="min-w-0 flex-1">
      <Link to={`/talent/${talent._id}`} className="inline-flex items-center gap-1.5 text-xl font-extrabold hover:text-brand-700">{talent.fullName}{talent.emailVerified && <VerifiedBadge className="h-5 w-5" />}</Link>
      <div className="text-ink-soft">{talent.headline}</div>
      <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
        {talent.country && <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{talent.country}</span>}
        {!!talent.totalExperienceYears && <span>· {talent.totalExperienceYears}+ Years</span>}
      </div>
      {!!talent.reviewsCount && <div className="mt-1"><Rating value={talent.rating} count={talent.reviewsCount} /></div>}
    </div>
    <div className="hidden w-64 md:block"><SkillTags skills={talent.skills} max={5} size="sm" /></div>
    <div className="flex shrink-0 flex-row items-center justify-between gap-3 sm:flex-col sm:items-end">
      {!!talent.hourlyRate && <div className="text-xl font-extrabold">${talent.hourlyRate} <span className="text-sm font-semibold text-ink-soft">/ hr</span></div>}
      <div className="flex items-center gap-2">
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
    if (!isAuthenticated) return nav("/login");
    if (user?._id === userId) return;
    try { const r = await (await import("@/services")).chatApi.start({ to: userId, jobId }); nav(`/messages?c=${r.data.data._id}`); } catch (e) { toast.error(errMsg(e)); }
  };
  if (className) return <button type="button" className={className} onClick={go}>{children}</button>;
  return <Button variant={variant} size={size} onClick={go}><MessageCircle className="h-4 w-4" />{children}</Button>;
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
    <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center">
      <div className="flex min-w-0 items-center gap-3 lg:w-[34%]">
        <CompanyLogo name={app.job?.company?.name} logo={app.job?.company?.logo} size={48} />
        <div className="min-w-0">
          <div className="truncate font-bold">{app.job?.title}</div>
          <div className="truncate text-sm text-ink-soft">{app.job?.company?.name}</div>
          <div className="mt-0.5 inline-flex items-center gap-1 text-xs text-ink-soft"><CalendarDays className="h-3.5 w-3.5" />Applied on {formatDate(app.createdAt)}</div>
        </div>
      </div>
      <div className="lg:w-24"><StatusBadge status={status} /></div>
      <div className="flex-1 overflow-x-auto"><StatusTracker steps={steps} /></div>
      <Link to={`/jobs/${app.job?._id}`}><Button variant="outline" size="sm">View Details</Button></Link>
    </div>
  );
};

export const IconStat = ({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) => (
  <div className="flex items-center justify-between border-b border-slate-100 py-2.5 text-sm last:border-0">
    <span className="inline-flex items-center gap-2.5 text-ink-soft [&_svg]:h-4 [&_svg]:w-4">{icon}{label}</span><b>{value}</b>
  </div>
);
export const BriefIcon = Briefcase;
