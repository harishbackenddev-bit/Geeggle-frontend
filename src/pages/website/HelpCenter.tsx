import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Briefcase, CreditCard, Layers, List, Search, ShieldCheck, User, Maximize2, Minimize2 } from "lucide-react";
import { Accordion, Button, PageLoader } from "@/components/ui";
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
    <div className="page-container py-10">
      <h1 className="text-4xl font-extrabold">Help Center – FAQs</h1>
      <p className="mt-2 text-ink-soft">Find answers to common questions or get support from our team.</p>
      <form onSubmit={(e) => { e.preventDefault(); setTerm(q); }} className="card mt-6 flex items-center gap-3 p-2 pl-5"><Search className="h-5 w-5 text-ink-soft" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder='Search for questions, e.g. "How to post a job?"' className="flex-1 bg-transparent py-3 text-sm outline-none" /><Button type="submit">Search</Button></form>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{CATS.map((c) => (
        <button key={c.name} onClick={() => setCategory(c.name)} className={cn("card flex flex-col items-center gap-1 p-5 text-center transition", category === c.name && "border-brand-300 bg-brand-50")}><c.icon className="h-7 w-7 text-brand-600" /><b>{c.name}</b><span className="text-xs text-ink-soft">{c.text}</span></button>
      ))}</div>
      <div className="mt-8 flex items-center justify-between"><h2 className="text-2xl font-extrabold">Frequently Asked Questions</h2><button onClick={() => setAll(!all)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">{all ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}{all ? "Collapse All" : "Expand All"}</button></div>
      <div className="mt-4 grid gap-5 lg:grid-cols-[280px_1fr]">
        <div className="card h-fit p-3">
          {[{ name: "All", icon: List }, ...CATS].map((c) => (
            <button key={c.name} onClick={() => setCategory(c.name)} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold", category === c.name ? "bg-brand-50 text-brand-700" : "hover:bg-slate-50")}><c.icon className="h-5 w-5" /><span className="flex-1">{c.name === "All" ? "All FAQs" : c.name}</span><span className="text-ink-mute">({counts[c.name] ?? 0})</span></button>
          ))}
        </div>
        {loading && !data ? <PageLoader /> : data?.data?.length
          ? <Accordion key={category + term + all} allOpen={all} items={data.data.map((f: any) => ({ id: f._id, title: f.question, body: f.answer }))} />
          : <p className="py-10 text-center text-ink-soft">No questions match your search.</p>}
      </div>
    </div>
  );
};
export default HelpCenter;
