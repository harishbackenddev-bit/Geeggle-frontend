import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Briefcase, Handshake, UserPlus, ShieldCheck, Zap, Globe, Smartphone, Apple, Play } from "lucide-react";
import { Avatar, Button, Card, PricePill, VerifiedBadge } from "@/components/ui";
import { CATEGORIES } from "@/constants";
import { MoreIcon } from "@/constants";
import { JobRow, MessageButton, SaveButton } from "@/components/cards";
import { SearchBar } from "@/components/forms/SearchBar";
import { StepsRow, TRUST_ITEMS } from "@/components/common";
import { useFetch } from "@/hooks/useFetch";
import { jobsApi, talentApi } from "@/services";
import { formatBudget, cn } from "@/lib/utils";
import type { Job, User } from "@/types";

const Home = () => {
  const nav = useNavigate();
  const [mode, setMode] = useState<"jobs" | "talent">("jobs");
  const [kw, setKw] = useState("");
  const [loc, setLoc] = useState("");
  const { data: jobs } = useFetch<{ data: Job[] }>(() => jobsApi.home(), []);
  const { data: talent } = useFetch<{ data: User[] }>(() => talentApi.featured(), []);
  const search = () => nav(`/${mode === "jobs" ? "jobs" : "talent"}?keywords=${encodeURIComponent(kw)}&location=${encodeURIComponent(loc)}`);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100/70">
        <div className="absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-brand-200/50" />
        <div className="page-container relative grid gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-bold text-brand-800"><Zap className="h-3.5 w-3.5" />Jobs • Gigs • Local Services • Remote Work</span>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] sm:text-6xl">Good work starts with a <span className="text-brand-600">connection.</span></h1>
            <p className="mt-5 max-w-md text-lg text-ink-soft"><b className="text-ink">One account. Any skill. Any location.</b><br />Find work, hire talent and get things done — locally or anywhere in the world.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/jobs"><Button size="lg"><Briefcase className="h-4 w-4" />Find Work <ArrowRight className="h-4 w-4" /></Button></Link>
              <Link to="/talent"><Button size="lg" variant="outline"><UserPlus className="h-4 w-4" />Hire Talent <ArrowRight className="h-4 w-4" /></Button></Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold text-ink-soft">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-600" />Verified Profiles</span>
              <span className="inline-flex items-center gap-2"><Zap className="h-4 w-4 text-brand-600" />Quick Hiring</span>
              <span className="inline-flex items-center gap-2"><Globe className="h-4 w-4 text-brand-600" />Local & Global</span>
            </div>
          </div>
          <div className="relative hidden items-center justify-center lg:flex">
            <div className="relative h-80 w-full max-w-lg rounded-[3rem] bg-gradient-to-br from-brand-500 to-brand-800 p-8 shadow-pop">
              <div className="absolute -left-6 top-10 rounded-2xl bg-white p-4 shadow-pop"><div className="text-3xl font-extrabold text-brand-700">10,000+</div><div className="text-xs text-ink-soft">Active Jobs</div></div>
              <div className="absolute -bottom-6 right-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-pop"><VerifiedBadge className="h-8 w-8" /><div><div className="font-extrabold">Verified Talent</div><div className="text-xs text-ink-soft">& Real Opportunities</div></div></div>
              <div className="flex h-full items-center justify-center text-[9rem] font-black text-white/90">G</div>
            </div>
          </div>
        </div>
        <div className="page-container relative -mb-8 pb-10">
          <div className="flex gap-2">
            {(["jobs", "talent"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)} className={cn("rounded-t-xl px-6 py-2.5 text-sm font-bold", mode === m ? "gradient-green text-white" : "bg-white text-ink")}>{m === "jobs" ? "Find Jobs" : "Find Talent"}</button>
            ))}
          </div>
          <SearchBar keywords={kw} onKeywords={setKw} location={loc} onLocation={setLoc} onSubmit={search} placeholder="Search for jobs, gigs or talent (e.g. designer, electrician, writer)" />
        </div>
      </section>

      <section className="page-container pt-16">
        <div className="mb-5 flex items-end justify-between"><div className="flex items-baseline gap-4"><h2 className="text-2xl font-extrabold">Explore by Category</h2><span className="hidden text-sm text-ink-soft sm:block">Find the right opportunity or talent across popular categories.</span></div><Link to="/jobs" className="text-sm font-semibold text-brand-700">View All Categories →</Link></div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {[...CATEGORIES.slice(0, 8), { name: "More Categories", icon: MoreIcon, tint: "bg-slate-50 text-slate-600" }].map((c) => (
            <Link key={c.name} to={c.name === "More Categories" ? "/jobs" : `/jobs?category=${encodeURIComponent(c.name)}`} className={cn("flex flex-col items-center gap-2 rounded-2xl p-4 text-center text-xs font-bold transition hover:-translate-y-0.5 hover:shadow-card", c.tint.split(" ")[0])}>
              <c.icon className={cn("h-7 w-7", c.tint.split(" ")[1])} />{c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="page-container py-10">
        <div className="rounded-xl2 bg-brand-50/70 p-6 md:p-8">
          <div className="grid items-center gap-6 md:grid-cols-[180px_1fr]">
            <h2 className="text-3xl font-extrabold leading-tight">How <span className="text-brand-700">Geeggle</span> Works</h2>
            <StepsRow steps={[
              { icon: <UserPlus />, title: "Create Your Profile", text: "Sign up in seconds and showcase your skills." },
              { icon: <Briefcase />, title: "Post or Find Work", text: "List a job or explore opportunities that match you." },
              { icon: <Handshake />, title: "Connect & Hire", text: "Chat, agree on terms and complete the work." },
            ]} />
          </div>
        </div>
      </section>

      <section className="page-container grid gap-6 pb-10 lg:grid-cols-2">
        <Card>
          <div className="mb-2 flex items-center justify-between"><h2 className="text-xl font-extrabold">Latest Jobs & Gigs</h2><Link to="/jobs" className="text-sm font-semibold text-brand-700">View All Jobs →</Link></div>
          <div className="divide-y divide-slate-100">
            {(jobs?.data || []).map((j) => <JobRow key={j._id} job={j} action={<><PricePill>{formatBudget(j)}</PricePill><SaveButton kind="job" id={j._id} saved={j.saved} /></>} />)}
            {jobs && !jobs.data.length && <p className="py-8 text-center text-sm text-ink-soft">No jobs yet. Be the first to post one!</p>}
          </div>
        </Card>
        <Card>
          <div className="mb-2 flex items-center justify-between"><h2 className="text-xl font-extrabold">Featured Talent</h2><Link to="/talent" className="text-sm font-semibold text-brand-700">View All Talent →</Link></div>
          <div className="divide-y divide-slate-100">
            {(talent?.data || []).map((t) => (
              <div key={t._id} className="flex items-center gap-3 py-3">
                <Avatar src={t.avatar} name={t.fullName} size={48} />
                <div className="min-w-0 flex-1"><Link to={`/talent/${t._id}`} className="inline-flex items-center gap-1 font-bold hover:text-brand-700">{t.fullName}<VerifiedBadge /></Link><div className="text-xs text-ink-soft">{t.headline}</div><div className="text-xs text-ink-soft">{t.country} · ${t.hourlyRate} / hr</div></div>
                <MessageButton userId={t._id} />
              </div>
            ))}
            {talent && !talent.data.length && <p className="py-8 text-center text-sm text-ink-soft">Talent will appear here soon.</p>}
          </div>
        </Card>
      </section>

      <section className="page-container">
        <div className="relative overflow-hidden rounded-xl2 bg-gradient-to-r from-brand-900 to-brand-700 p-8 text-white md:p-10">
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <h2 className="text-4xl font-extrabold leading-tight">Local talent.<br />Global opportunities.</h2>
            <p className="max-w-xs text-sm text-brand-100">Whether you need help nearby or across the world, Geeggle brings the right people together.</p>
            <Link to="/login?tab=signup"><Button variant="lime" size="lg">Join Geeggle Free <ArrowRight className="h-4 w-4" /></Button></Link>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_ITEMS.map((t) => <div key={t.title} className="flex items-center gap-3"><t.icon className="h-7 w-7 shrink-0 text-brand-600" /><div><div className="text-sm font-bold">{t.title}</div><div className="text-xs text-ink-soft">{t.text}</div></div></div>)}
        </div>
      </section>

      <section className="page-container py-12">
        <div className="grid items-center gap-8 rounded-xl2 bg-brand-50/60 p-8 md:grid-cols-[1fr_auto]">
          <div className="flex items-center gap-6"><Smartphone className="hidden h-24 w-24 text-brand-600 sm:block" />
            <div><h2 className="text-3xl font-extrabold">Take Geeggle <span className="text-brand-600">with you</span></h2><p className="mt-1 text-ink-soft">Find work, hire talent and stay connected — anytime, anywhere.</p></div></div>
          <div className="flex gap-3"><Button variant="ghost" className="rounded-xl bg-black text-white hover:bg-black/90"><Apple className="h-4 w-4" />App Store</Button><Button variant="ghost" className="rounded-xl bg-black text-white hover:bg-black/90"><Play className="h-4 w-4" />Google Play</Button></div>
        </div>
      </section>
    </>
  );
};
export default Home;
