import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronRight, Crown, Rocket, Zap, ShieldCheck, Lock, MessageCircle, Globe } from "lucide-react";
import { Button, Card, ProgressBar, Donut } from "@/components/ui";
import { cn } from "@/lib/utils";

/** Green tinted hero banner used on every dashboard page (title + subtitle + decorative art) */
export const PageBanner = ({ title, subtitle, icon, action, breadcrumb }: { title: string; subtitle?: string; icon?: ReactNode; action?: ReactNode; breadcrumb?: ReactNode }) => (
  <div className="relative mb-5 overflow-hidden rounded-xl2 border border-slate-100 bg-gradient-to-r from-white via-white to-brand-50 p-6 shadow-card">
    <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-100/80 blur-sm" />
    <div className="absolute -bottom-12 right-24 h-32 w-32 rounded-full bg-brand-200/50" />
    {icon && <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 text-brand-600 sm:block [&_svg]:h-20 [&_svg]:w-20">{icon}</div>}
    <div className="relative flex items-center justify-between gap-4">
      <div>
        {breadcrumb}
        <h1 className="text-3xl font-extrabold">{title}</h1>
        {subtitle && <p className="mt-1 max-w-xl text-ink-soft">{subtitle}</p>}
      </div>
      {action && <div className="relative">{action}</div>}
    </div>
  </div>
);

/** Dashboard stat tile (Matched Jobs 24, Active Jobs 8, …) */
export const StatCard = ({ label, value, icon, tone = "green" }: { label: string; value: ReactNode; icon: ReactNode; tone?: "green" | "blue" | "purple" | "orange" }) => {
  const tones = { green: "bg-brand-50 text-brand-600", blue: "bg-sky-50 text-sky-600", purple: "bg-violet-50 text-violet-600", orange: "bg-orange-50 text-orange-500" };
  return (
    <div className={cn("flex items-center gap-4 rounded-xl2 p-5", tones[tone].split(" ")[0])}>
      <span className={cn("flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm", tones[tone].split(" ")[1])}>{icon}</span>
      <div><div className="text-3xl font-extrabold leading-none">{value}</div><div className="mt-1 text-sm text-ink-soft">{label}</div></div>
    </div>
  );
};

export const UpgradeCard = ({ text = "Get more visibility, apply faster and stand out.", icon = "rocket" }: { text?: string; icon?: "rocket" | "crown" }) => (
  <div className="mt-6 rounded-xl2 bg-gradient-to-b from-brand-50 to-brand-100/60 p-5 text-center">
    <div className="mb-2 flex justify-center text-brand-600">{icon === "rocket" ? <Rocket className="h-10 w-10" /> : <Crown className="h-10 w-10" />}</div>
    <h4 className="text-xl font-extrabold">Upgrade to Pro</h4>
    <p className="mt-1 text-sm text-ink-soft">{text}</p>
    <Link to="/pricing"><Button full className="mt-4">Upgrade Now <ArrowRight className="h-4 w-4" /></Button></Link>
  </div>
);

/** Section card with title + optional "View All" link */
export const Panel = ({ title, link, linkLabel = "View All", children, className, action }: { title: string; link?: string; linkLabel?: string; children: ReactNode; className?: string; action?: ReactNode }) => (
  <Card className={className}>
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-lg font-extrabold">{title}</h3>
      {link && <Link to={link} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">{linkLabel} <ArrowRight className="h-3.5 w-3.5" /></Link>}
      {action}
    </div>
    {children}
  </Card>
);

/** Profile completion card with checklist rows (Job Seeker dashboard, Edit Profile) */
export const CompletenessCard = ({ percent, steps, onStep }: { percent: number; steps: { label: string; done: boolean; optional?: boolean; to?: string }[]; onStep?: (i: number) => void }) => (
  <Panel title="Profile Completeness" action={<b className="text-lg text-brand-700">{percent}%</b>}>
    <ProgressBar value={percent} />
    <ul className="mt-4 divide-y divide-slate-100">
      {steps.map((s, i) => (
        <li key={s.label}>
          <button type="button" onClick={() => onStep?.(i)} className="flex w-full items-center gap-3 py-2.5 text-sm">
            <span className={cn("flex h-6 w-6 items-center justify-center rounded-full", s.done ? "bg-brand-600 text-white" : "border-2 border-slate-200")}>{s.done && <Check className="h-3.5 w-3.5" />}</span>
            <span className="flex-1 text-left">{s.label}{s.optional && <span className="text-ink-mute"> (Optional)</span>}</span>
            <ChevronRight className="h-4 w-4 text-ink-mute" />
          </button>
        </li>
      ))}
    </ul>
  </Panel>
);

export const QuickActionList = ({ items }: { items: { label: string; to: string; icon: ReactNode }[] }) => (
  <div className="space-y-2">
    {items.map((a) => (
      <Link key={a.label} to={a.to} className="flex items-center gap-3 rounded-xl bg-brand-50/60 px-3 py-3 text-sm font-semibold hover:bg-brand-100">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand-600">{a.icon}</span>
        <span className="flex-1">{a.label}</span><ChevronRight className="h-4 w-4 text-ink-mute" />
      </Link>
    ))}
  </div>
);

export const SummaryDonut = Donut;

/** Dark/gradient green CTA banner used at the bottom of public pages */
export const CTABanner = ({ title, text, primary, secondary }: { title: string; text?: string; primary: { label: string; to: string }; secondary?: { label: string; to: string } }) => (
  <section className="page-container py-10">
    <div className="relative overflow-hidden rounded-xl2 bg-gradient-to-r from-brand-900 via-brand-800 to-brand-600 px-8 py-10 text-white sm:px-12">
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5" />
      <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div><h2 className="text-3xl font-extrabold">{title}</h2>{text && <p className="mt-2 max-w-lg text-brand-100">{text}</p>}</div>
        <div className="flex flex-wrap gap-3">
          <Link to={primary.to}><Button variant="lime" size="lg">{primary.label} <ArrowRight className="h-4 w-4" /></Button></Link>
          {secondary && <Link to={secondary.to}><Button variant="outline" size="lg" className="border-white/60 bg-transparent text-white hover:bg-white/10">{secondary.label} <ArrowRight className="h-4 w-4" /></Button></Link>}
        </div>
      </div>
    </div>
  </section>
);

export const TRUST_ITEMS = [
  { icon: ShieldCheck, title: "Verified Profiles", text: "Work with real people and trusted accounts." },
  { icon: Zap, title: "Quick & Easy", text: "Get started and take action in just a few minutes." },
  { icon: Lock, title: "Safe & Secure", text: "Your information and transactions are protected." },
  { icon: MessageCircle, title: "Direct Communication", text: "Talk and collaborate with no unnecessary steps." },
  { icon: Globe, title: "Local & Global", text: "Opportunity near you or far." },
];

export const TrustStrip = ({ items = TRUST_ITEMS.slice(0, 4) }: { items?: typeof TRUST_ITEMS }) => (
  <div className="rounded-xl2 bg-brand-50/70 px-6 py-5">
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((t) => (
        <div key={t.title} className="flex items-start gap-3">
          <t.icon className="mt-0.5 h-7 w-7 shrink-0 text-brand-600" />
          <div><div className="font-bold">{t.title}</div><div className="text-xs text-ink-soft">{t.text}</div></div>
        </div>
      ))}
    </div>
  </div>
);

/** 3-step process row (How Geeggle works, Our approach) */
export const StepsRow = ({ steps, tone = "green" }: { steps: { icon: ReactNode; title: string; text: string }[]; tone?: "green" | "blue" }) => (
  <div className="grid gap-6 md:grid-cols-3">
    {steps.map((s, i) => (
      <div key={s.title} className="relative flex flex-col items-center text-center md:items-start md:text-left">
        <div className="flex items-center gap-3">
          <span className={cn("flex h-20 w-20 items-center justify-center rounded-full [&_svg]:h-9 [&_svg]:w-9", tone === "green" ? "bg-brand-100 text-brand-700" : "bg-sky-100 text-sky-700")}>{s.icon}</span>
          {i < steps.length - 1 && <ArrowRight className="hidden h-5 w-5 text-brand-400 md:block" />}
        </div>
        <h3 className="mt-3 flex items-center gap-2 text-lg font-bold">
          <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-xs text-white", tone === "green" ? "bg-brand-600" : "bg-sky-700")}>{i + 1}</span>{s.title}
        </h3>
        <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
      </div>
    ))}
  </div>
);

/** Left-hand filter group with title + clear (Find Jobs / Find Talent sidebars) */
export const FilterSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="border-t border-slate-100 py-4 first:border-0 first:pt-0"><h4 className="mb-2 font-bold">{title}</h4>{children}</div>
);
