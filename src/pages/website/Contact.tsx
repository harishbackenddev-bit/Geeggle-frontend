import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Briefcase, ChevronRight, Clock, CreditCard, Headphones, Mail, MessageCircle, Send, ShieldCheck, User } from "lucide-react";
import toast from "react-hot-toast";
import { Button, Card, Input, Select, Textarea } from "@/components/ui";
import { websiteApi } from "@/services";
import { errMsg } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

const TOPICS = [
  { icon: User, title: "Account & Profile", text: "Manage your account, profile, and settings", cat: "Account & Profile" },
  { icon: Briefcase, title: "Jobs & Applications", text: "Posting, applying, and managing jobs", cat: "Jobs & Applications" },
  { icon: CreditCard, title: "Payments & Billing", text: "Plans, payments, and invoices", cat: "Payments & Billing" },
  { icon: ShieldCheck, title: "Safety & Trust", text: "Account security, verification, and safe hiring", cat: "Safety & Trust" },
];

const Contact = () => {
  const { user } = useAuth();
  const [f, setF] = useState({ name: user?.fullName || "", email: user?.email || "", subject: "", accountType: user?.role === "employer" ? "employer" : "seeker", message: "" });
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState("");
  const set = (k: string, v: string) => setF((s) => ({ ...s, [k]: v }));
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true);
    try { const r = await websiteApi.contact(f); toast.success(r.data.message); setF((s) => ({ ...s, subject: "", message: "" })); } catch (er) { toast.error(errMsg(er)); } finally { setBusy(false); }
  };
  return (
    <div className="page-container py-10">
      <h1 className="text-4xl font-extrabold">Contact & Help Center</h1>
      <p className="mt-2 max-w-xl text-ink-soft">We're here to help. Get in touch with our team or find quick answers to common questions.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-3"><Mail className="h-8 w-8 text-brand-600" /><div><h2 className="text-2xl font-extrabold">Contact Us</h2><p className="text-sm text-ink-soft">Have a question, suggestion, or need support? Send us a message.</p></div></div>
          <form onSubmit={submit} className="space-y-4">
            <Input label="Your Name" required value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="Enter your full name" icon={<User className="h-4 w-4" />} />
            <Input label="Email Address" required type="email" value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="Enter your email address" icon={<Mail className="h-4 w-4" />} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Select label="Subject" required value={f.subject} onChange={(e) => set("subject", e.target.value)} placeholder="Select a subject" options={["Account help", "Job posting", "Applications", "Payments & billing", "Report an issue", "Other"]} />
              <div><span className="mb-1.5 block text-sm font-semibold">Account Type</span><div className="flex gap-5 pt-2.5">{[["seeker", "Job Seeker"], ["employer", "Employer"]].map(([v, l]) => <label key={v} className="flex items-center gap-2 text-sm"><input type="radio" className="accent-brand-600" checked={f.accountType === v} onChange={() => set("accountType", v)} />{l}</label>)}</div></div>
            </div>
            <Textarea label="Your Message" required maxChars={500} value={f.message} onChange={(e) => set("message", e.target.value)} placeholder="Tell us how we can help you…" />
            <Button type="submit" size="lg" loading={busy}><Send className="h-4 w-4" />Send Message</Button>
          </form>
        </Card>
        <div className="space-y-6">
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3"><BookOpen className="h-8 w-8 text-brand-600" /><div><h2 className="text-2xl font-extrabold">Help Center</h2><p className="text-sm text-ink-soft">Find answers, guides, and step-by-step help.</p></div></div>
            <form onSubmit={(e) => { e.preventDefault(); window.location.href = `/help?search=${encodeURIComponent(q)}`; }} className="mb-4 flex overflow-hidden rounded-xl border border-slate-200"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for help articles…" className="flex-1 px-4 py-2.5 text-sm outline-none" /><button className="bg-brand-100 px-4 text-brand-700" aria-label="Search">⌕</button></form>
            <div className="grid gap-3 sm:grid-cols-2">{TOPICS.map((t) => <Link key={t.title} to={`/help?category=${encodeURIComponent(t.cat)}`} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 hover:bg-brand-50"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><t.icon className="h-5 w-5" /></span><div className="flex-1"><b className="text-sm">{t.title}</b><p className="text-xs text-ink-soft">{t.text}</p></div><ChevronRight className="h-4 w-4" /></Link>)}</div>
          </Card>
          <Card className="p-6"><div className="mb-3 flex items-center gap-3"><Headphones className="h-8 w-8 text-brand-600" /><div><h2 className="text-2xl font-extrabold">Other Ways to Reach Us</h2></div></div>
            <div className="grid gap-4 text-center sm:grid-cols-3">
              <div><Mail className="mx-auto mb-1 h-6 w-6 text-brand-600" /><b>Email Us</b><p className="text-xs text-ink-soft">support@geeggle.com</p></div>
              <div><MessageCircle className="mx-auto mb-1 h-6 w-6 text-brand-600" /><b>Live Chat</b><p className="text-xs text-ink-soft">Chat with our support team</p></div>
              <div><Clock className="mx-auto mb-1 h-6 w-6 text-brand-600" /><b>Support Hours</b><p className="text-xs text-ink-soft">Mon – Sat, 9:00 AM – 7:00 PM (IST)</p></div>
            </div></Card>
        </div>
      </div>
      <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl2 bg-brand-50 p-6 sm:flex-row sm:items-center"><div><h3 className="text-xl font-extrabold">Frequently Asked Questions</h3><p className="text-sm text-ink-soft">Quick answers to common questions about Geeggle.</p></div><Link to="/help"><Button variant="outline">View All FAQs →</Button></Link></div>
    </div>
  );
};
export default Contact;
