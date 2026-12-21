import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Briefcase, CreditCard, Layers, List, Search, ShieldCheck, User, Maximize2, Minimize2 } from "lucide-react";
import { Accordion, Button, NoData, PageLoader } from "@/components/ui";
import { useFetch } from "@/hooks/useFetch";
import { websiteApi } from "@/services";
import { cn } from "@/lib/utils";

const CATS = [
  { name: "Account & Profile", icon: User, text: "Create, manage, and secure your account" },
  { name: "Jobs & Applications", icon: Briefcase, text: "Posting, applying, and tracking jobs" },
  { name: "Payments & Billing", icon: CreditCard, text: "Plans, invoices, and payment methods" },
  { name: "Safety & Trust", icon: ShieldCheck, text: "Verification, privacy, and safe hiring" },
  { name: "General", icon: Layers, text: "Platform features and how it works" },
];

const HelpCenter = () => {
  const [sp] = useSearchParams();
  const [category, setCategory] = useState(sp.get("category") || "All");
  const [q, setQ] = useState(sp.get("search") || "");
  const [term, setTerm] = useState(q);
  const [all, setAll] = useState(false);
  const { data, loading } = useFetch<any>(() => websiteApi.faqs({ category, search: term }), [category, term]);
  const counts = data?.counts || {};
  return (
    <div className="help">
      <section className="page-hero hero-padding-0">
        <div className="container hero-container">
          <div className="hero-content">
            <h1>Help Center – <span className="ui-accent">FAQs</span></h1>
            <p>Find answers to common questions or get support from our team.</p>
          </div>
          <img src="/assets/images/help-center-faq-banner.webp" alt="help-center-faq-banner" />
        </div>
      </section>
      <div className="page-body">
        <div className="container">
          <form onSubmit={(e) => { e.preventDefault(); setTerm(q); }} className="ui-card help__search"><Search size={20} className="ui-muted-soft" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder='Search for questions, e.g. "How to post a job?"' /><Button type="submit">Search</Button></form>
          <div className="help__cats">{CATS.map((c) => (
            <button type="button" key={c.name} onClick={() => setCategory(c.name)} className={cn("ui-card help__cat", category === c.name && "is-active")}><c.icon size={32} /><b>{c.name}</b><span>{c.text}</span></button>
          ))}</div>
          <div className="help__bar"><h2>Frequently Asked Questions</h2><button type="button" onClick={() => setAll(!all)} className="link-btn">{all ? <Minimize2 size={16} /> : <Maximize2 size={16} />}{all ? "Collapse All" : "Expand All"}</button></div>
          <div className="help__grid">
            <div className="ui-card help__menu">
              {[{ name: "All", icon: List }, ...CATS].map((c) => (
                <button type="button" key={c.name} onClick={() => setCategory(c.name)} className={cn("help__menu-item", category === c.name && "is-active")}><c.icon size={20} /><span>{c.name === "All" ? "All FAQs" : c.name}</span><span className="ui-muted">({counts[c.name] ?? 0})</span></button>
              ))}
            </div>
            {loading && !data ? <PageLoader /> : data?.data?.length
              ? <Accordion key={category + term + all} allOpen={all} items={data.data.map((f: any) => ({ id: f._id, title: f.question, body: f.answer }))} />
              : <NoData text="No questions found." />}
          </div>
        </div>
      </div>

    </div>
  );
};
export default HelpCenter;
