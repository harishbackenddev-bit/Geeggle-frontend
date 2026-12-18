import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronRight, Crown, Rocket, Zap, ShieldCheck, Lock, MessageCircle, Globe } from "lucide-react";
import { Button, Card, ProgressBar, Donut } from "@/components/ui";
import { cn } from "@/lib/utils";

/** Green tinted hero banner used on every dashboard page (title + subtitle + decorative art) */
export const PageBanner = ({ title, subtitle, icon, action, breadcrumb }: { title: string; subtitle?: string; icon?: ReactNode; action?: ReactNode; breadcrumb?: ReactNode }) => (
  <div className="banner">
    <div className="banner__blob banner__blob--a" />
    <div className="banner__blob banner__blob--b" />
    {icon && <div className="banner__icon">{icon}</div>}
    <div className="banner__row">
      <div>
        {breadcrumb}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && <div className="banner__action">{action}</div>}
    </div>
  </div>
);

/** Dashboard stat tile (Matched Jobs 24, Active Jobs 8, …) */
export const StatCard = ({ label, value, icon, tone = "green" }: { label: string; value: ReactNode; icon: ReactNode; tone?: "green" | "blue" | "purple" | "orange" }) => (
  <div className={cn("stat", `stat--${tone}`)}>
    <span className="stat__icon">{icon}</span>
    <div><div className="stat__value">{value}</div><div className="stat__label">{label}</div></div>
  </div>
);

export const UpgradeCard = ({ text = "Get more visibility, apply faster and stand out.", icon = "rocket" }: { text?: string; icon?: "rocket" | "crown" }) => (
  <div className="upgrade">
    <div className="upgrade__icon">{icon === "rocket" ? <Rocket size={40} /> : <Crown size={40} />}</div>
    <h4>Upgrade to Pro</h4>
    <p>{text}</p>
    <Link to="/pricing"><Button full>Upgrade Now <ArrowRight size={16} /></Button></Link>
  </div>
);

/** Section card with title + optional "View All" link */
export const Panel = ({ title, link, linkLabel = "View All", children, className, action }: { title: string; link?: string; linkLabel?: string; children: ReactNode; className?: string; action?: ReactNode }) => (
  <Card className={cn("panel", className)}>
    <div className="panel__head">
      <h3>{title}</h3>
      {link && <Link to={link} className="panel__link">{linkLabel} <ArrowRight size={14} /></Link>}
      {action}
    </div>
    {children}
  </Card>
);

/** Profile completion card with checklist rows (Job Seeker dashboard, Edit Profile) */
export const CompletenessCard = ({ percent, steps, onStep }: { percent: number; steps: { label: string; done: boolean; optional?: boolean; to?: string }[]; onStep?: (i: number) => void }) => (
  <Panel title="Profile Completeness" action={<b className="completeness__pct">{percent}%</b>}>
    <ProgressBar value={percent} />
    <ul className="checklist">
      {steps.map((s, i) => (
        <li key={s.label}>
          <button type="button" onClick={() => onStep?.(i)} className="checklist__row">
            <span className={cn("checklist__dot", s.done && "is-done")}>{s.done && <Check size={14} />}</span>
            <span className="checklist__label">{s.label}{s.optional && <span className="ui-muted"> (Optional)</span>}</span>
            <ChevronRight size={16} className="ui-muted" />
          </button>
        </li>
      ))}
    </ul>
  </Panel>
);

export const QuickActionList = ({ items }: { items: { label: string; to: string; icon: ReactNode }[] }) => (
  <div className="quick-actions">
    {items.map((a) => (
      <Link key={a.label} to={a.to} className="quick-actions__item">
        <span className="quick-actions__icon">{a.icon}</span>
        <span className="quick-actions__label">{a.label}</span><ChevronRight size={16} className="ui-muted" />
      </Link>
    ))}
  </div>
);

export const SummaryDonut = Donut;

/** Dark/gradient green CTA banner used at the bottom of public pages */
export const CTABanner = ({ title, text, primary, secondary }: { title: string; text?: string; primary: { label: string; to: string }; secondary?: { label: string; to: string } }) => (
  <section className="container cta-wrap">
    <div className="cta">
      <div className="cta__circle" />
      <div className="cta__row">
        <div><h2>{title}</h2>{text && <p>{text}</p>}</div>
        <div className="cta__actions">
          <Link to={primary.to}><Button variant="lime" size="lg">{primary.label} <ArrowRight size={16} /></Button></Link>
          {secondary && <Link to={secondary.to}><Button variant="outline" size="lg" className="ui-btn--on-dark">{secondary.label} <ArrowRight size={16} /></Button></Link>}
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
  <div className="trust">
    <div className="trust__grid">
      {items.map((t) => (
        <div key={t.title} className="trust__item">
          <t.icon size={40} />
          <div><div className="trust__title">{t.title}</div><div className="trust__text">{t.text}</div></div>
        </div>
      ))}
    </div>
  </div>
);
const StepsArrow = () => (
  <svg
    className="steps__arrow"
    width="65"
    height="30"
    viewBox="0 0 65 30"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g
      fill="none"
      stroke="currentcolor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Dashed sections */}
      <path d="M4 15 H9" />
      <path d="M16 15 H21" />
      <path d="M28 15 H33" />
      <path d="M40 15 H45" />

      {/* Connected arrow */}
      <path d="M45 15 H60 L51 6 M60 15 L51 24" />
    </g>
  </svg>
);
/** 3-step process row (How Geeggle works, Our approach) */
export const StepsRow = ({ steps, tone = "green" }: { steps: { icon: ReactNode; title: string; text: string }[]; tone?: "green" | "blue" }) => (
  <div className={cn("steps", `steps--${tone}`)}>
    {steps.map((s, i) => (
      <div key={s.title} className="steps__item">
        <div className="steps__top">
          <span className="steps__icon">{s.icon}</span>
          {i < steps.length - 1 && <StepsArrow />}
        </div>
        <h3><span className="steps__num">{i + 1}</span>{s.title}</h3>
        <p>{s.text}</p>
      </div>
    ))}
  </div>
);

/** Left-hand filter group with title (Find Talent sidebar) */
export const FilterSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="filter-section"><h4>{title}</h4>{children}</div>
);
