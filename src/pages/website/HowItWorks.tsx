import { Briefcase, ClipboardCheck, Handshake, Search, UserPlus, Users } from "lucide-react";
import { CTABanner, StepsRow, TRUST_ITEMS, TrustStrip } from "@/components/common";
import { Badge } from "@/components/ui";

const HowItWorks = () => (
  <>
    <section className="page-hero hero-padding-0">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>How <span className="ui-accent">Geeggle</span> Works</h1><p>A simple and transparent platform to find work, hire talent and get things done.</p>
        </div>
        <img src="/assets/images/how-geegle-works.webp" alt="how-geegle-works-banner" />
        </div>
    </section>
    <div className="container page-body">
      <div className="how-block how-block--green">
        <div><Badge>For Job Seekers</Badge><h2 className="heading-underline">Find Work That Fits You</h2><p>Create your profile, explore opportunities and work with great employers.</p></div>
        <StepsRow steps={[{ icon: <UserPlus />, title: "Create Your Profile", text: "Showcase your skills, experience and portfolio." }, { icon: <Search />, title: "Find Opportunities", text: "Browse jobs and gigs that match your skills." }, { icon: <ClipboardCheck />, title: "Apply & Get Hired", text: "Send your application, chat with employers and start working." }]} />
      </div>
      <div className="how-block how-block--blue">
        <div><Badge tone="blue">For Employers</Badge><h2 className="heading-underline">Hire the Right Talent</h2><p>Post a job, find qualified professionals and get your work done.</p></div>
        <StepsRow tone="blue" steps={[{ icon: <Briefcase />, title: "Post a Job", text: "Describe your requirement and publish in minutes." }, { icon: <Users />, title: "Find & Shortlist Talent", text: "Explore profiles, review skills and select the best fit." }, { icon: <Handshake />, title: "Hire & Collaborate", text: "Discuss, agree on terms and get started." }]} />
      </div>
      <TrustStrip items={[TRUST_ITEMS[0], TRUST_ITEMS[1], TRUST_ITEMS[2], TRUST_ITEMS[3]]} />
    </div>
    <CTABanner title="Ready to Get Started?" text="Join Geeggle today and find opportunities or the right talent — all in one place." primary={{ label: "Sign Up Free", to: "/login?tab=signup" }} secondary={{ label: "Post a Job", to: "/employer/post-job" }} />
  </>
);
export default HowItWorks;
