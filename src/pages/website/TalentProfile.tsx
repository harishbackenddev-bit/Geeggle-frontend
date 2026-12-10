import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Briefcase, CalendarDays, ChevronRight, Clock, GraduationCap, Home, Languages, Layers, MapPin, Share2, ShieldCheck, Mail, Phone, Star, Repeat, ExternalLink, ArrowRight, Wallet } from "lucide-react";
import toast from "react-hot-toast";
import { Avatar, Badge, Button, PageLoader, Rating, SkillTags, StarRow, Tabs, VerifiedBadge } from "@/components/ui";
import { IconStat, MessageButton, SaveButton } from "@/components/cards";
import { useFetch } from "@/hooks/useFetch";
import { useAuth } from "@/context/AuthContext";
import { userApi } from "@/services";
import { assetUrl, formatDate } from "@/lib/utils";

const Side = ({ title, right, children }: { title?: string; right?: React.ReactNode; children: React.ReactNode }) => (
  <div className="card p-5">{title && <div className="mb-3 flex items-center justify-between"><h3 className="text-lg font-extrabold">{title}</h3>{right}</div>}{children}</div>
);

const TalentProfile = () => {
  const { id = "" } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const { data, loading, reload } = useFetch<any>(() => userApi.talentProfile(id), [id]);
  const [tab, setTab] = useState("overview");
  if (loading && !data) return <PageLoader />;
  const t = data?.data;
  if (!t) return <div className="page-container py-20 text-center"><h1 className="text-2xl font-bold">Profile not found</h1><Link to="/talent" className="text-brand-700">Back to talent</Link></div>;
  const hire = () => { if (!user) return nav("/login"); if (user.role !== "employer") return toast.error("Switch to an employer account to hire"); nav(`/messages?to=${t._id}`); };

  return (
    <div className="page-container py-6">
      <nav className="mb-4 flex items-center gap-2 text-sm text-ink-soft"><Link to="/"><Home className="h-4 w-4" /></Link><ChevronRight className="h-3.5 w-3.5" /><Link to="/talent">Find Talent</Link><ChevronRight className="h-3.5 w-3.5" /><b className="text-ink">{t.fullName}</b></nav>
      <div className="flex flex-col items-start gap-6 rounded-xl2 bg-gradient-to-r from-brand-100 via-brand-50 to-white p-6 md:flex-row md:items-center">
        <Avatar src={t.avatar} name={t.fullName} size={160} online={t.availability === "available"} />
        <div className="flex-1">
          <h1 className="flex items-center gap-2 text-4xl font-extrabold">{t.fullName}{t.emailVerified && <VerifiedBadge className="h-7 w-7" />}</h1>
          <div className="mt-1 text-lg">{t.headline}</div>
          <div className="mt-3 flex flex-wrap gap-5 text-ink-soft"><span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{t.country || t.location}</span>{!!t.totalExperienceYears && <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4" />{t.totalExperienceYears}+ Years Experience</span>}</div>
          {!!t.reviewsCount && <div className="mt-2"><Rating value={t.rating} count={t.reviewsCount} /></div>}
        </div>
        <div className="flex flex-wrap items-center gap-2"><Button size="lg" onClick={hire}><Briefcase className="h-4 w-4" />Hire Me</Button><MessageButton userId={t._id} size="md">Message</MessageButton>
          <SaveButton kind="talent" id={t._id} saved={t.saved} heart onChange={() => reload()} className="border border-slate-200 bg-white" />
          <button onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied"); }} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white" aria-label="Share"><Share2 className="h-5 w-5" /></button></div>
      </div>

      <Tabs className="mt-6" value={tab} onChange={setTab} items={[{ key: "overview", label: "Overview" }, { key: "portfolio", label: "Portfolio" }, { key: "reviews", label: "Reviews", count: t.reviewsCount }, { key: "history", label: "Work History" }]} />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="card space-y-8 p-6">
          {tab === "overview" && (<>
            <section><h2 className="mb-2 text-2xl font-extrabold">About Me</h2><p className="leading-relaxed text-ink-soft">{t.about || "No description yet."}</p></section>
            {!!t.skills?.length && <section><h2 className="mb-3 text-2xl font-extrabold">Skills</h2><SkillTags skills={t.skills} max={20} /></section>}
            {!!t.portfolio?.length && <section><div className="mb-3 flex items-center justify-between"><h2 className="text-2xl font-extrabold">Featured Work</h2><button onClick={() => setTab("portfolio")} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">View All Portfolio <ArrowRight className="h-4 w-4" /></button></div>
              <div className="grid gap-4 sm:grid-cols-3">{t.portfolio.slice(0, 3).map((p: any) => <a key={p._id} href={p.url} target="_blank" rel="noreferrer noopener" className="group block"><div className="aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-brand-200 to-brand-500">{p.image && <img src={assetUrl(p.image)} alt={p.title} className="h-full w-full object-cover" />}</div><div className="mt-2 flex items-center justify-between text-sm font-semibold group-hover:text-brand-700">{p.title}<ExternalLink className="h-4 w-4" /></div></a>)}</div></section>}
            {!!t.reviews?.length && <ReviewsBlock reviews={t.reviews.slice(0, 3)} onAll={() => setTab("reviews")} />}
          </>)}
          {tab === "portfolio" && (<section><h2 className="mb-4 text-2xl font-extrabold">Portfolio</h2>{t.portfolio?.length ? <div className="grid gap-4 sm:grid-cols-2">{t.portfolio.map((p: any) => <a key={p._id} href={p.url} target="_blank" rel="noreferrer noopener" className="block"><div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-brand-200 to-brand-500">{p.image && <img src={assetUrl(p.image)} alt="" className="h-full w-full rounded-xl object-cover" />}</div><div className="mt-2 font-semibold">{p.title}</div></a>)}</div> : <p className="text-ink-soft">No portfolio items yet.</p>}</section>)}
          {tab === "reviews" && <ReviewsBlock reviews={t.reviews || []} />}
          {tab === "history" && (<section><h2 className="mb-4 text-2xl font-extrabold">Work History</h2>{t.workExperience?.length ? <ul className="space-y-4">{t.workExperience.map((w: any) => <li key={w._id} className="border-l-4 border-brand-200 pl-4"><div className="font-bold">{w.title}</div><div className="text-sm text-ink-soft">{w.company} · {w.from} – {w.current ? "Present" : w.to}</div>{w.description && <p className="mt-1 text-sm">{w.description}</p>}</li>)}</ul> : <p className="text-ink-soft">No work history added.</p>}</section>)}
        </div>

        <aside className="space-y-5">
          <Side title="Availability" right={<Badge className="gap-1.5"><span className="h-2 w-2 rounded-full bg-brand-600" />{t.availability === "available" ? "Available Now" : "Busy"}</Badge>}>
            <IconStat icon={<Clock />} label="Response Time" value={t.responseTime} />
            {!!t.minimumProject && <IconStat icon={<CalendarDays />} label="Minimum Project" value={`$${t.minimumProject}+`} />}
            {t.hourlyRate !== undefined && <IconStat icon={<Wallet />} label="Hourly Rate" value={`$${t.hourlyRate} / hr`} />}
            {!!t.languages?.length && <IconStat icon={<Languages />} label="Languages" value={t.languages.join(", ")} />}
          </Side>
          <Side>
            {!!t.totalExperienceYears && <IconStat icon={<Briefcase />} label="Experience" value={`${t.totalExperienceYears}+ Years`} />}
            {!!t.projectsCount && <IconStat icon={<Layers />} label="Total Projects" value={`${t.projectsCount}+`} />}
            {!!t.reviewsCount && <IconStat icon={<Star />} label="Client Rating" value={`${t.rating} / 5`} />}
            {!!t.repeatClients && <IconStat icon={<Repeat />} label="Repeat Clients" value={`${t.repeatClients}%`} />}
          </Side>
          {!!t.education?.length && <Side title="Education">{t.education.map((e: any) => <div key={e._id} className="flex gap-3"><GraduationCap className="h-6 w-6 shrink-0 text-brand-600" /><div><div className="font-bold">{e.degree}</div><div className="text-sm text-ink-soft">{e.school} · {e.from} – {e.to}</div></div></div>)}</Side>}
          <Side title="Verification">
            {[[true, "Profile Verified", ShieldCheck], [t.emailVerified, "Email Verified", Mail], [t.phoneVerified, "Phone Verified", Phone]].map(([ok, label, Icon]: any) => (
              <div key={label} className={`flex items-center gap-3 py-2 ${ok ? "" : "opacity-40"}`}><Icon className="h-5 w-5 text-brand-600" /><span className="font-semibold">{label}</span></div>
            ))}
          </Side>
          <p className="text-center text-xs text-ink-mute">Member since {formatDate(t.createdAt, { month: "long", year: "numeric" })}</p>
        </aside>
      </div>
    </div>
  );
};

const ReviewsBlock = ({ reviews, onAll }: { reviews: any[]; onAll?: () => void }) => (
  <section>
    <div className="mb-3 flex items-center justify-between"><h2 className="text-2xl font-extrabold">Client Reviews</h2>{onAll && <button onClick={onAll} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">View All Reviews <ArrowRight className="h-4 w-4" /></button>}</div>
    {reviews.length ? <div className="grid gap-4 md:grid-cols-3">{reviews.map((r) => (
      <div key={r._id} className="rounded-xl border border-slate-100 p-4"><div className="flex items-center gap-2.5"><Avatar src={r.reviewer?.avatar} name={r.reviewer?.fullName} size={36} /><div><div className="text-sm font-bold">{r.reviewer?.fullName}</div><div className="text-xs text-ink-soft">{r.projectTitle}</div></div></div><div className="mt-2"><StarRow n={r.rating} /></div><p className="mt-2 text-sm text-ink-soft">{r.comment}</p></div>
    ))}</div> : <p className="text-ink-soft">No reviews yet.</p>}
  </section>
);
export default TalentProfile;
