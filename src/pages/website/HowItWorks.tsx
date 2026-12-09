import { Briefcase, ClipboardCheck, Handshake, Search, UserPlus, Users } from "lucide-react";
import { CTABanner, StepsRow, TRUST_ITEMS, TrustStrip } from "@/components/common";
import { Badge } from "@/components/ui";

const HowItWorks = () => (
  <>
    <section className="bg-gradient-to-br from-brand-50 to-white py-14">
      <div className="page-container"><h1 className="text-5xl font-extrabold">How <span className="text-brand-600">Geeggle</span> Works</h1><p className="mt-3 max-w-lg text-lg text-ink-soft">A simple and transparent platform to find work, hire talent and get things done.</p></div>
    </section>
    <div className="page-container space-y-6 py-8">
      <div className="grid items-center gap-6 rounded-xl2 border border-brand-100 bg-brand-50/50 p-6 lg:grid-cols-[260px_1fr]">
        <div><Badge>For Job Seekers</Badge><h2 className="mt-3 text-3xl font-extrabold leading-tight">Find Work That Fits You</h2><p className="mt-2 text-sm text-ink-soft">Create your profile, explore opportunities and work with great employers.</p></div>
        <StepsRow steps={[{ icon: <UserPlus />, title: "Create Your Profile", text: "Showcase your skills, experience and portfolio." }, { icon: <Search />, title: "Find Opportunities", text: "Browse jobs and gigs that match your skills." }, { icon: <ClipboardCheck />, title: "Apply & Get Hired", text: "Send your application, chat with employers and start working." }]} />
      </div>
      <div className="grid items-center gap-6 rounded-xl2 border border-sky-100 bg-sky-50/50 p-6 lg:grid-cols-[260px_1fr]">
        <div><Badge tone="blue">For Employers</Badge><h2 className="mt-3 text-3xl font-extrabold leading-tight">Hire the Right Talent</h2><p className="mt-2 text-sm text-ink-soft">Post a job, find qualified professionals and get your work done.</p></div>
        <StepsRow tone="blue" steps={[{ icon: <Briefcase />, title: "Post a Job", text: "Describe your requirement and publish in minutes." }, { icon: <Users />, title: "Find & Shortlist Talent", text: "Explore profiles, review skills and select the best fit." }, { icon: <Handshake />, title: "Hire & Collaborate", text: "Discuss, agree on terms and get started." }]} />
      </div>
      <TrustStrip items={[TRUST_ITEMS[0], TRUST_ITEMS[1], TRUST_ITEMS[2], TRUST_ITEMS[3]]} />
    </div>
    <CTABanner title="Ready to Get Started?" text="Join Geeggle today and find opportunities or the right talent — all in one place." primary={{ label: "Sign Up Free", to: "/login?tab=signup" }} secondary={{ label: "Post a Job", to: "/employer/post-job" }} />
  </>
);
export default HowItWorks;
