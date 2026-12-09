import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Logo } from "@/components/ui";

const COLS = [
  { title: "For Job Seekers", links: [["Find Jobs", "/jobs"], ["Create Profile", "/login?tab=signup"], ["Job Alerts", "/seeker/alerts"], ["Career Resources", "/help"]] },
  { title: "For Employers", links: [["Find Talent", "/talent"], ["Post a Job", "/employer/post-job"], ["Hiring Plans", "/pricing"], ["Business Solutions", "/pricing"]] },
  { title: "Company", links: [["About Geeggle", "/about"], ["How It Works", "/how-it-works"], ["Pricing", "/pricing"], ["Contact Us", "/contact"]] },
  { title: "Support", links: [["Help Center", "/help"], ["Safety & Trust", "/help"], ["Community Guidelines", "/help"], ["Report an Issue", "/contact"]] },
];

const Footer = () => (
  <footer className="mt-10 bg-gradient-to-b from-brand-800 to-brand-900 text-brand-100">
    <div className="page-container grid gap-10 py-12 md:grid-cols-5">
      <div>
        <Logo light />
        <p className="mt-3 text-sm">Jobs, gigs and talent — all in one place.</p>
        <div className="mt-4 flex gap-3">{[Linkedin, Instagram, Youtube, Facebook, Twitter].map((I, i) => <a key={i} href="#" aria-label="social" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><I className="h-4 w-4" /></a>)}</div>
      </div>
      {COLS.map((c) => (
        <div key={c.title}>
          <h4 className="mb-3 font-bold text-white">{c.title}</h4>
          <ul className="space-y-2 text-sm">{c.links.map(([l, to]) => <li key={l}><Link to={to} className="hover:text-white">{l}</Link></li>)}</ul>
        </div>
      ))}
    </div>
    <div className="border-t border-white/10">
      <div className="page-container flex flex-col items-center justify-between gap-2 py-4 text-xs sm:flex-row">
        <span>© {new Date().getFullYear()} Geeggle. All rights reserved.</span>
        <span className="flex gap-4"><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Cookies</a></span>
      </div>
    </div>
  </footer>
);
export default Footer;
