import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Briefcase, CalendarDays, ChevronRight, Clock, GraduationCap, Home, Languages, Layers, MapPin, Share2, ShieldCheck, Mail, Phone, Star, Repeat, ExternalLink, ArrowRight, Wallet } from "lucide-react";
import toast from "react-hot-toast";
import { Avatar, Badge, Button, NoData, PageLoader, Rating, SkillTags, StarRow, Tabs, VerifiedBadge } from "@/components/ui";
import { IconStat, MessageButton, SaveButton } from "@/components/cards";
import { useFetch } from "@/hooks/useFetch";
import { useAuth } from "@/context/AuthContext";
import { userApi } from "@/services";
import { assetUrl, cn, formatDate } from "@/lib/utils";

const Side = ({ title, right, children }: { title?: string; right?: React.ReactNode; children: React.ReactNode }) => (
  <div className="ui-card side-card">{title && <div className="side-card__head"><h3>{title}</h3>{right}</div>}{children}</div>
);

const TalentProfile = () => {
  const { id = "" } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const { data, loading, reload } = useFetch<any>(() => userApi.talentProfile(id), [id]);
  const [tab, setTab] = useState("overview");
  if (loading && !data) return <PageLoader />;
  const t = data?.data;
  if (!t) return <div className="container not-found"><h1>Profile not found</h1><Link to="/talent" className="link-btn">Back to talent</Link></div>;
  const hire = () => { if (!user) return nav("/login"); if (user.role !== "employer") return toast.error("Switch to an employer account to hire"); nav(`/messages?to=${t._id}`); };

  return (
    <div className="container detail">
      <nav className="breadcrumb"><Link to="/"><Home size={16} /></Link><ChevronRight size={14} /><Link to="/talent">Find Talent</Link><ChevronRight size={14} /><b>{t.fullName}</b></nav>
      <div className="profile-hero">
        <Avatar src={t.avatar} name={t.fullName} size={160} online={t.availability === "available"} />
        <div className="profile-hero__main">
          <h1>{t.fullName}{t.emailVerified && <VerifiedBadge size={28} />}</h1>
          <div className="profile-hero__headline">{t.headline}</div>
          <div className="meta-row meta-row--wide">{(t.country || t.location) && <span><MapPin size={16} />{t.country || t.location}</span>}{!!t.totalExperienceYears && <span><Briefcase size={16} />{t.totalExperienceYears}+ Years Experience</span>}</div>
          {!!t.reviewsCount && <div className="profile-hero__rating"><Rating value={t.rating} count={t.reviewsCount} /></div>}
        </div>
        <div className="profile-hero__actions"><Button size="lg" onClick={hire}><Briefcase size={16} />Hire Me</Button><MessageButton userId={t._id} size="md">Message</MessageButton>
          <SaveButton kind="talent" id={t._id} saved={t.saved} heart onChange={() => reload()} className="save-btn--bordered" />
          <button type="button" onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied"); }} className="save-btn save-btn--bordered" aria-label="Share"><Share2 size={20} /></button></div>
      </div>

      <Tabs className="detail__tabs" value={tab} onChange={setTab} items={[{ key: "overview", label: "Overview" }, { key: "portfolio", label: "Portfolio" }, { key: "reviews", label: "Reviews", count: t.reviewsCount }, { key: "history", label: "Work History" }]} />

      <div className="profile-grid">
        <div className="ui-card profile-main">
          {tab === "overview" && (<>
            <section><h2>About Me</h2>{t.about ? <p className="ui-muted-soft">{t.about}</p> : <NoData text="No description added" />}</section>
            <section><h2>Skills</h2>{t.skills?.length ? <SkillTags skills={t.skills} max={20} /> : <NoData text="No skills added" />}</section>
            {!!t.portfolio?.length && <section><div className="section-head"><h2>Featured Work</h2><button type="button" onClick={() => setTab("portfolio")} className="link-btn">View All Portfolio <ArrowRight size={16} /></button></div>
              <div className="work-grid">{t.portfolio.slice(0, 3).map((p: any) => <a key={p._id} href={p.url} target="_blank" rel="noreferrer noopener" className="work"><div className="work__img">{p.image && <img src={assetUrl(p.image)} alt={p.title} />}</div><div className="work__title">{p.title}<ExternalLink size={16} /></div></a>)}</div></section>}
            {!!t.reviews?.length && <ReviewsBlock reviews={t.reviews.slice(0, 3)} onAll={() => setTab("reviews")} />}
          </>)}
          {tab === "portfolio" && (<section><h2>Portfolio</h2>{t.portfolio?.length ? <div className="work-grid work-grid--2">{t.portfolio.map((p: any) => <a key={p._id} href={p.url} target="_blank" rel="noreferrer noopener" className="work"><div className="work__img">{p.image && <img src={assetUrl(p.image)} alt="" />}</div><div className="work__title">{p.title}</div></a>)}</div> : <NoData text="No portfolio items yet" />}</section>)}
          {tab === "reviews" && <ReviewsBlock reviews={t.reviews || []} />}
          {tab === "history" && (<section><h2>Work History</h2>{t.workExperience?.length ? <ul className="timeline">{t.workExperience.map((w: any) => <li key={w._id}><div className="timeline__title">{w.title}</div><div className="ui-muted-soft">{w.company} · {w.from} – {w.current ? "Present" : w.to}</div>{w.description && <p>{w.description}</p>}</li>)}</ul> : <NoData text="No work history added" />}</section>)}
        </div>

        <aside className="stack">
          <Side title="Availability" right={<Badge className="badge-dot"><span className="badge-dot__dot" />{t.availability === "available" ? "Available Now" : "Busy"}</Badge>}>
            {t.responseTime && <IconStat icon={<Clock />} label="Response Time" value={t.responseTime} />}
            {!!t.minimumProject && <IconStat icon={<CalendarDays />} label="Minimum Project" value={`$${t.minimumProject}+`} />}
            {!!t.hourlyRate && <IconStat icon={<Wallet />} label="Hourly Rate" value={`$${t.hourlyRate} / hr`} />}
            {!!t.languages?.length && <IconStat icon={<Languages />} label="Languages" value={t.languages.join(", ")} />}
          </Side>
          <Side>
            {!!t.totalExperienceYears && <IconStat icon={<Briefcase />} label="Experience" value={`${t.totalExperienceYears}+ Years`} />}
            {!!t.projectsCount && <IconStat icon={<Layers />} label="Total Projects" value={`${t.projectsCount}+`} />}
            {!!t.reviewsCount && <IconStat icon={<Star />} label="Client Rating" value={`${t.rating} / 5`} />}
            {!!t.repeatClients && <IconStat icon={<Repeat />} label="Repeat Clients" value={`${t.repeatClients}%`} />}
            {!t.totalExperienceYears && !t.projectsCount && !t.reviewsCount && !t.repeatClients && <NoData text="No statistics yet" />}
          </Side>
          {!!t.education?.length && <Side title="Education">{t.education.map((e: any) => <div key={e._id} className="edu"><GraduationCap size={24} /><div><div className="edu__degree">{e.degree}</div><div className="ui-muted-soft">{e.school} · {e.from} – {e.to}</div></div></div>)}</Side>}
          <Side title="Verification">
            {[[true, "Profile Verified", ShieldCheck], [t.emailVerified, "Email Verified", Mail], [t.phoneVerified, "Phone Verified", Phone]].map(([ok, label, Icon]: any) => (
              <div key={label} className={cn("verify-row", !ok && "is-off")}><Icon size={20} /><span>{label}</span></div>
            ))}
          </Side>
          <p className="member-since">Member since {formatDate(t.createdAt, { month: "long", year: "numeric" })}</p>
        </aside>
      </div>
    </div>
  );
};

const ReviewsBlock = ({ reviews, onAll }: { reviews: any[]; onAll?: () => void }) => (
  <section>
    <div className="section-head"><h2>Client Reviews</h2>{onAll && <button type="button" onClick={onAll} className="link-btn">View All Reviews <ArrowRight size={16} /></button>}</div>
    {reviews.length ? <div className="review-grid">{reviews.map((r) => (
      <div key={r._id} className="review-card"><div className="review-card__who"><Avatar src={r.reviewer?.avatar} name={r.reviewer?.fullName} size={36} /><div><div className="review-card__name">{r.reviewer?.fullName}</div><div className="ui-muted-soft">{r.projectTitle}</div></div></div><StarRow n={r.rating} /><p>{r.comment}</p></div>
    ))}</div> : <NoData text="No reviews yet" />}
  </section>
);
export default TalentProfile;
