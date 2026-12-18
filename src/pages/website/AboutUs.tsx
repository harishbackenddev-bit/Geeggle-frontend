import { Link } from "react-router-dom";
import { Briefcase, Globe, Layers, MessageCircle, Search, Users, CheckCircle2, Zap, Handshake } from "lucide-react";
import { Button, NoData } from "@/components/ui";
import { CTABanner, TrustStrip, TRUST_ITEMS } from "@/components/common";
import { useFetch } from "@/hooks/useFetch";
import { websiteApi } from "@/services";

const Belief = ({ icon: I, title, text }: any) => <div className="ui-card belief"><span className="belief__icon"><I size={24} /></span><div><h3>{title}</h3><p>{text}</p></div></div>;

const AboutUs = () => {
  const { data, loading } = useFetch<any>(() => websiteApi.stats(), []);
  const s = data?.data;
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>About <span className="ui-accent">Geeggle</span></h1>
          <p>Connecting people with work and talent locally and globally.</p>
          <div className="page-hero__actions"><Link to="/login?tab=signup"><Button>Join Geeggle Free</Button></Link><Link to="/how-it-works"><Button variant="outline">How It Works</Button></Link></div>
        </div>
      </section>
      <div className="container page-body page-body--wide">
        {s ? <div className="about-stats">
          {[[Users, s.registeredUsers, "Registered Users"], [Briefcase, s.jobsPosted, "Jobs Posted"], [Layers, s.projectsCompleted, "Projects Completed"], [CheckCircle2, s.averageRating ? `${s.averageRating}/5` : "–", "Average Rating"]].map(([I, v, l]: any) => (
            <div key={l} className="about-stats__item"><I size={32} /><div><div className="about-stats__value">{typeof v === "number" ? v.toLocaleString() : v}</div><div className="about-stats__label">{l}</div></div></div>
          ))}
        </div> : !loading && <NoData text="Platform statistics are not available right now." />}
        <div className="mission"><h2>Our Mission</h2><p>Geeggle helps people find work, hire talent, and get things done without a complicated process.</p></div>
        <section><h2 className="center-title">What <span className="ui-accent">We Believe</span></h2>
          <div className="grid-4f">
            <Belief icon={Briefcase} title="Simple Hiring" text="A straightforward way to find work or hire talent." />
            <Belief icon={Users} title="Real Opportunities" text="Genuine jobs and gigs for diverse skills and industries." />
            <Belief icon={Globe} title="Local & Global Reach" text="Opportunity without limits — in your city and around the world." />
            <Belief icon={MessageCircle} title="Direct Communication" text="Talk, plan, and work together with ease." />
          </div></section>
        <section><h2 className="center-title">Who <span className="ui-accent">Geeggle</span> Is For</h2>
          <div className="grid-2">
            <div className="ui-card audience"><div><h3>For Job Seekers</h3><p>Find full-time jobs, part-time work, and flexible gigs that match your skills, schedule, and career goals.</p><Link to="/jobs"><Button size="sm">Find Work →</Button></Link></div><Search size={80} className="audience__art" /></div>
            <div className="ui-card audience"><div><h3>For Employers</h3><p>Find the right talent for your business, project, or one-time task — quickly and easily.</p><Link to="/talent"><Button size="sm">Find Talent →</Button></Link></div><Handshake size={80} className="audience__art" /></div>
          </div></section>
        <section><h2 className="center-title">Why Choose <span className="ui-accent">Geeggle?</span></h2>
          <div className="grid-4f">{[[Zap, "Hire Faster", "Find the right talent quickly and easily."], [TRUST_ITEMS[0].icon, "Work with Confidence", "Verified profiles, reviews, and secure payments."], [Layers, "Flexible & Scalable", "From short tasks to long-term projects."], [MessageCircle, "Friendly Support", "Real support when you need it."]].map(([I, t, d]: any) => <div key={t} className="why"><I size={32} /><div><b>{t}</b><p>{d}</p></div></div>)}</div></section>
        <TrustStrip />
      </div>
      <CTABanner title="Join Geeggle Today" text="Post a job, find talent, and get work done with confidence." primary={{ label: "Get Started for Free", to: "/login?tab=signup" }} />
    </>
  );
};
export default AboutUs;
