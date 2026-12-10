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
  <div className="page-container py-14">
    <div className="mx-auto max-w-xl text-center"><h1 className="text-5xl font-extrabold">Simple, <span className="text-brand-600">transparent</span> pricing</h1><p className="mt-3 text-ink-soft">Start free. Upgrade when you need more visibility and speed.</p></div>
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {PLANS.map((p) => (
        <div key={p.name} className={cn("card flex flex-col p-7", p.featured && "border-brand-400 shadow-pop ring-2 ring-brand-200")}>
          <h3 className="text-xl font-extrabold">{p.name}</h3>
          <div className="mt-3"><span className="text-5xl font-extrabold">{p.price}</span> <span className="text-ink-soft">{p.note}</span></div>
          <ul className="my-6 flex-1 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-2 text-sm"><Check className="h-5 w-5 shrink-0 text-brand-600" />{f}</li>)}</ul>
          <Link to={p.to}><Button full variant={p.featured ? "primary" : "outline"}>{p.cta}</Button></Link>
        </div>
      ))}
    </div>
    <p className="mt-6 text-center text-xs text-ink-mute">Prices shown are placeholders — connect your payment provider (Stripe/Razorpay) to activate billing.</p>
  </div>
);
export default Pricing;
