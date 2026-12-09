import { Link } from "react-router-dom";
import { Briefcase, Globe, Layers, MessageCircle, Search, Users, CheckCircle2, Zap, Handshake } from "lucide-react";
import { Button } from "@/components/ui";
import { CTABanner, TrustStrip, TRUST_ITEMS } from "@/components/common";
import { useFetch } from "@/hooks/useFetch";
import { websiteApi } from "@/services";

const Belief = ({ icon: I, title, text }: any) => <div className="card flex items-start gap-4 p-5"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><I className="h-6 w-6" /></span><div><h3 className="font-extrabold">{title}</h3><p className="text-sm text-ink-soft">{text}</p></div></div>;

const AboutUs = () => {
  const { data } = useFetch<any>(() => websiteApi.stats(), []);
  const s = data?.data;
  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-white py-14">
        <div className="page-container">
          <h1 className="text-5xl font-extrabold">About <span className="text-brand-600">Geeggle</span></h1>
          <p className="mt-3 max-w-lg text-xl text-ink-soft">Connecting people with work and talent locally and globally.</p>
          <div className="mt-6 flex gap-3"><Link to="/login?tab=signup"><Button>Join Geeggle Free</Button></Link><Link to="/how-it-works"><Button variant="outline">How It Works</Button></Link></div>
        </div>
      </section>
      <div className="page-container space-y-12 py-10">
        {s && <div className="grid grid-cols-2 gap-4 rounded-xl2 bg-brand-50/70 p-6 md:grid-cols-4">
          {[[Users, s.registeredUsers, "Registered Users"], [Briefcase, s.jobsPosted, "Jobs Posted"], [Layers, s.projectsCompleted, "Projects Completed"], [CheckCircle2, `${s.averageRating}/5`, "Average Rating"]].map(([I, v, l]: any) => (
            <div key={l} className="flex items-center gap-3"><I className="h-8 w-8 text-brand-600" /><div><div className="text-2xl font-extrabold">{typeof v === "number" ? v.toLocaleString() : v}</div><div className="text-xs text-ink-soft">{l}</div></div></div>
          ))}
        </div>}
        <div className="rounded-xl2 bg-brand-50 px-8 py-6 md:flex md:items-center md:gap-8"><h2 className="text-3xl font-extrabold">Our Mission</h2><p className="mt-2 text-lg md:mt-0">Geeggle helps people find work, hire talent, and get things done without a complicated process.</p></div>
        <section><h2 className="mb-6 text-center text-3xl font-extrabold">What <span className="text-brand-600">We Believe</span></h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Belief icon={Briefcase} title="Simple Hiring" text="A straightforward way to find work or hire talent." />
            <Belief icon={Users} title="Real Opportunities" text="Genuine jobs and gigs for diverse skills and industries." />
            <Belief icon={Globe} title="Local & Global Reach" text="Opportunity without limits — in your city and around the world." />
            <Belief icon={MessageCircle} title="Direct Communication" text="Talk, plan, and work together with ease." />
          </div></section>
        <section><h2 className="mb-6 text-center text-3xl font-extrabold">Who <span className="text-brand-600">Geeggle</span> Is For</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="card flex items-center justify-between gap-4 p-6"><div><h3 className="text-xl font-extrabold text-brand-700">For Job Seekers</h3><p className="mt-1 text-sm text-ink-soft">Find full-time jobs, part-time work, and flexible gigs that match your skills, schedule, and career goals.</p><Link to="/jobs"><Button size="sm" className="mt-4">Find Work →</Button></Link></div><Search className="hidden h-20 w-20 text-brand-200 sm:block" /></div>
            <div className="card flex items-center justify-between gap-4 p-6"><div><h3 className="text-xl font-extrabold text-brand-700">For Employers</h3><p className="mt-1 text-sm text-ink-soft">Find the right talent for your business, project, or one-time task — quickly and easily.</p><Link to="/talent"><Button size="sm" className="mt-4">Find Talent →</Button></Link></div><Handshake className="hidden h-20 w-20 text-brand-200 sm:block" /></div>
          </div></section>
        <section><h2 className="mb-6 text-center text-3xl font-extrabold">Why Choose <span className="text-brand-600">Geeggle?</span></h2>
          <div className="grid gap-4 md:grid-cols-4">{[[Zap, "Hire Faster", "Find the right talent quickly and easily."], [TRUST_ITEMS[0].icon, "Work with Confidence", "Verified profiles, reviews, and secure payments."], [Layers, "Flexible & Scalable", "From short tasks to long-term projects."], [MessageCircle, "Friendly Support", "Real support when you need it."]].map(([I, t, d]: any) => <div key={t} className="flex gap-3"><I className="h-8 w-8 shrink-0 text-brand-600" /><div><b>{t}</b><p className="text-sm text-ink-soft">{d}</p></div></div>)}</div></section>
        <TrustStrip />
      </div>
      <CTABanner title="Join Geeggle Today" text="Post a job, find talent, and get work done with confidence." primary={{ label: "Get Started for Free", to: "/login?tab=signup" }} />
    </>
  );
};
export default AboutUs;
