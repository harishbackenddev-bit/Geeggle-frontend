import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Briefcase, ChevronRight, Clock, CreditCard, Headphones, Mail, MessageCircle, Search, Send, ShieldCheck, User } from "lucide-react";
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
    <div className="container page-body contact">
      <h1 className="page-title">Contact & Help Center</h1>
      <p className="page-lead">We're here to help. Get in touch with our team or find quick answers to common questions.</p>
      <div className="contact__grid">
        <Card className="contact__card">
          <div className="contact__head"><Mail size={32} /><div><h2>Contact Us</h2><p>Have a question, suggestion, or need support? Send us a message.</p></div></div>
          <form onSubmit={submit} className="form-stack">
            <Input label="Your Name" required value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="Enter your full name" icon={<User size={16} />} />
            <Input label="Email Address" required type="email" value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="Enter your email address" icon={<Mail size={16} />} />
            <div className="grid-2">
              <Select label="Subject" required value={f.subject} onChange={(e) => set("subject", e.target.value)} placeholder="Select a subject" options={["Account help", "Job posting", "Applications", "Payments & billing", "Report an issue", "Other"]} />
              <div><span className="ui-field__label">Account Type</span><div className="radio-row">{[["seeker", "Job Seeker"], ["employer", "Employer"]].map(([v, l]) => <label key={v}><input type="radio" checked={f.accountType === v} onChange={() => set("accountType", v)} />{l}</label>)}</div></div>
            </div>
            <Textarea label="Your Message" required maxChars={500} value={f.message} onChange={(e) => set("message", e.target.value)} placeholder="Tell us how we can help you…" />
            <Button type="submit" size="lg" loading={busy}><Send size={16} />Send Message</Button>
          </form>
        </Card>
        <div className="stack stack--lg">
          <Card className="contact__card">
            <div className="contact__head"><BookOpen size={32} /><div><h2>Help Center</h2><p>Find answers, guides, and step-by-step help.</p></div></div>
            <form onSubmit={(e) => { e.preventDefault(); window.location.href = `/help?search=${encodeURIComponent(q)}`; }} className="help-search"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for help articles…" /><button aria-label="Search"><Search size={16} /></button></form>
            <div className="grid-2 grid-2--tight">{TOPICS.map((t) => <Link key={t.title} to={`/help?category=${encodeURIComponent(t.cat)}`} className="topic"><span className="topic__icon"><t.icon size={20} /></span><div className="topic__main"><b>{t.title}</b><p>{t.text}</p></div><ChevronRight size={16} /></Link>)}</div>
          </Card>
          <Card className="contact__card"><div className="contact__head"><Headphones size={32} /><div><h2>Other Ways to Reach Us</h2></div></div>
            <div className="reach">
              <div><Mail size={24} /><b>Email Us</b><p>support@geeggle.com</p></div>
              <div><MessageCircle size={24} /><b>Live Chat</b><p>Chat with our support team</p></div>
              <div><Clock size={24} /><b>Support Hours</b><p>Mon – Sat, 9:00 AM – 7:00 PM (IST)</p></div>
            </div></Card>
        </div>
      </div>
      <div className="faq-banner"><div><h3>Frequently Asked Questions</h3><p>Quick answers to common questions about Geeggle.</p></div><Link to="/help"><Button variant="outline">View All FAQs →</Button></Link></div>
    </div>
  );
};
export default Contact;
