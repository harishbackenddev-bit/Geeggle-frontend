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
      <section className="page-hero hero-padding-0">
        <div className="container hero-container">
          <div className="hero-content">
            <h1>About <span className="ui-accent">Geeggle</span></h1>
            <p>Connecting people with work and talent locally and globally.</p>
            <div className="page-hero__actions"><Link to="/login?tab=signup"><Button>Join Geeggle Free</Button></Link><Link to="/how-it-works"><Button variant="outline">How It Works</Button></Link></div>
          </div>
          <img src="/assets/images/about-us-banner.webp" alt="about-us-banner" />
        </div>
      </section>
      <div className="container page-body page-body--wide">
        <div className="mission"><h2>Our Mission</h2><p>Geeggle helps people find work, hire talent, and get things done without a complicated process.</p></div>
        {/* {s ? <div className="about-stats">
          {[[Users, s.registeredUsers, "Registered Users"], [Briefcase, s.jobsPosted, "Jobs Posted"], [Layers, s.projectsCompleted, "Projects Completed"], [CheckCircle2, s.averageRating ? `${s.averageRating}/5` : "–", "Average Rating"]].map(([I, v, l]: any) => (
            <div key={l} className="about-stats__item"><I size={32} /><div><div className="about-stats__value">{typeof v === "number" ? v.toLocaleString() : v}</div><div className="about-stats__label">{l}</div></div></div>
          ))}
        </div> : !loading && <NoData text="Platform statistics are not available right now." />} */}

        <section><h2 className="center-title">What <span className="ui-accent">We Believe</span></h2>
          <div className="grid-4f">
            <Belief icon={Briefcase} title="Simple Hiring" text="A straightforward way to find work or hire talent." />
            <Belief icon={Users} title="Real Opportunities" text="Genuine jobs and gigs for diverse skills and industries." />
            <Belief icon={Globe} title="Local & Global Reach" text="Opportunity without limits — in your city and around the world." />
            <Belief icon={MessageCircle} title="Direct Communication" text="Talk, plan, and work together with ease." />
          </div></section>
        <section><h2 className="center-title">Who <span className="ui-accent">Geeggle</span> Is For</h2>
          <div className="grid-2">
            <div className="ui-card audience"><img src="/assets/images/for-job-seekers.webp" alt="For Job Seekers" /><div><h3>For Job Seekers</h3><p>Find full-time jobs, part-time work, and flexible gigs that match your skills, schedule, and career goals.</p><Link to="/jobs"><Button size="lg">Find Work</Button></Link></div></div>
            <div className="ui-card audience"><img src="/assets/images/for-employees.webp" alt="For Employers" /><div><h3>For Employers</h3><p>Find the right talent for your business, project, or one-time task — quickly and easily.</p><Link to="/talent"><Button size="lg">Find Talent</Button></Link></div></div>
          </div></section>
        <section><div className="center-heading"><h2 className="center-title">Our <span className="ui-accent">Approach</span></h2><p >A simple process that gets you from opportunity to getting things done.</p></div>
          <div className="grid-3 our-approch">{[[Zap, "1. Discover", "Browse jobs, gigs, or talent that fit your needs."], [TRUST_ITEMS[0].icon, "2. Connect", "Reach out, discuss details, and align on the work."], [Layers, "3. Hire", "Get the job done and build lasting work relationships."]].map(([I, t, d]: any) => <div key={t} className="ui-card why"><span className="why__icon"><I size={32} /></span><div><b>{t}</b><p>{d}</p></div></div>)}</div></section>
        <TrustStrip />
      </div>
      <CTABanner title="Ready to find work, hire talent, or get things done?" text="Join Geeggle today and be part of a simpler, more open marketplace." primary={{ label: "Find Work", to: "/login?tab=signup" }} secondary={{ label: "Post a Job", to: "#" }} />
    </>
  );
};
export default AboutUs;
