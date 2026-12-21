import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const PLANS = [
  { name: "Free", price: "$0", note: "Forever", features: ["Create a profile", "Browse jobs & talent", "Apply to jobs / post 1 job", "Direct messaging"], cta: "Get Started", to: "/login?tab=signup" },
  { name: "Pro – Job Seeker", price: "$9", note: "per month", features: ["Priority in search results", "Instant job alerts", "Unlimited applications", "Priority support"], cta: "Upgrade Now", to: "/login?tab=signup", featured: true },
  { name: "Pro – Employer", price: "$29", note: "per month", features: ["Unlimited job posts", "Featured job listings", "Advanced talent filters", "Team members & priority support"], cta: "Upgrade Now", to: "/login?tab=signup" },
];

const Pricing = () => (
  <div className="pricing">
    <section className="page-hero hero-padding-0">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>Simple, <span className="ui-accent">Transparent Pricing</span></h1>
          <p>Start free. Upgrade when you need more visibility and speed.</p>
        </div>
        <img src="/assets/images/pricing-page-banner.webp" alt="pricing-page-banner" />
      </div>
    </section>
    <div className="page-body">
      <div className="container">
        <div className="pricing__grid">
          {PLANS.map((p) => (
            <div key={p.name} className={cn("ui-card plan", p.featured && "is-featured")}>
              <h3>{p.name}</h3>
              <div className="plan__price"><span>{p.price}</span> {p.note}</div>
              <ul>{p.features.map((f) => <li key={f}><Check size={20} />{f}</li>)}</ul>
              <Link to={p.to}><Button full variant={p.featured ? "primary" : "outline"}>{p.cta}</Button></Link>
            </div>
          ))}
        </div>
        <p className="pricing__note">Prices shown are placeholders — connect your payment provider (Stripe/Razorpay) to activate billing.</p>
      </div>
    </div>

  </div>
);
export default Pricing;
