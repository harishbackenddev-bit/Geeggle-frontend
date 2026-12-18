import { ReactNode } from "react";
import { BadgeCheck, Check, Loader2, Star } from "lucide-react";
import { cn, initials, assetUrl } from "@/lib/utils";

export const Spinner = ({ className, size = 20 }: { className?: string; size?: number }) => <Loader2 size={size} className={cn("ui-spin ui-spinner", className)} />;
export const PageLoader = () => <div className="ui-page-loader"><Spinner size={32} /></div>;

export const Card = ({ children, className, tint }: { children: ReactNode; className?: string; tint?: boolean }) => (
  <div className={cn(tint ? "ui-card ui-card--tint" : "ui-card", className)}>{children}</div>
);

export const Avatar = ({ src, name, size = 40, online, square }: { src?: string; name?: string; size?: number; online?: boolean; square?: boolean }) => (
  <span className="ui-avatar" style={{ width: size, height: size }}>
    {src ? <img src={assetUrl(src)} alt={name} className={cn("ui-avatar__img", square && "is-square")} />
      : <span className={cn("ui-avatar__fallback", square && "is-square")} style={{ fontSize: size / 2.8 }}>{initials(name)}</span>}
    {online && <span className="ui-avatar__online" />}
  </span>
);

/** Square company logo with initial fallback */
export const CompanyLogo = ({ name, logo, size = 48 }: { name?: string; logo?: string; size?: number }) => (
  <Avatar src={logo} name={name || "?"} size={size} square />
);

export const Badge = ({ children, tone = "green", className }: { children: ReactNode; tone?: "green" | "blue" | "yellow" | "red" | "gray" | "purple"; className?: string }) => (
  <span className={cn("ui-badge", `ui-badge--${tone}`, className)}>{children}</span>
);

const STATUS_TONE: Record<string, any> = {
  Active: "green", "In Review": "green", Interview: "blue", Offered: "yellow", Hired: "green", Rejected: "red", Closed: "gray", Paused: "yellow", Draft: "gray",
  Applied: "blue", Shortlisted: "purple", "In Progress": "green", Ongoing: "green", Completed: "green", Upcoming: "blue",
};
export const StatusBadge = ({ status }: { status: string }) => <Badge tone={STATUS_TONE[status] || "gray"}>{status}</Badge>;

export const VerifiedBadge = ({ className, size = 16 }: { className?: string; size?: number }) => <BadgeCheck size={size} className={cn("ui-verified", className)} />;

export const Rating = ({ value = 0, count }: { value?: number; count?: number }) => (
  <span className="ui-rating">
    <Star size={16} className="ui-star" />
    <b>{value.toFixed(1)}</b>
    {count !== undefined && <span className="ui-muted">({count} reviews)</span>}
  </span>
);

export const StarRow = ({ n = 5 }: { n?: number }) => <span className="ui-stars">{Array.from({ length: n }).map((_, i) => <Star key={i} size={16} className="ui-star" />)}</span>;

export const SkillTags = ({ skills = [], max = 5, size = "md" }: { skills?: string[]; max?: number; size?: "sm" | "md" }) => (
  <div className="ui-tags">
    {skills.slice(0, max).map((s) => <span key={s} className={cn("ui-tag", size === "sm" && "ui-tag--sm")}>{s}</span>)}
    {skills.length > max && <span className="ui-tags__more">+{skills.length - max}</span>}
  </div>
);

export const PricePill = ({ children }: { children: ReactNode }) => <span className="ui-price">{children}</span>;

export const EmptyState = ({ title, text, action }: { title: string; text?: string; action?: ReactNode }) => (
  <div className="ui-empty">
    <div className="ui-empty__icon"><Check size={24} /></div>
    <h3>{title}</h3>
    {text && <p>{text}</p>}
    {action && <div className="ui-empty__action">{action}</div>}
  </div>
);

/** Small inline "no data" message used inside panels when an API returns nothing */
export const NoData = ({ text = "No data available" }: { text?: string }) => <p className="ui-nodata">{text}</p>;

export const SectionTitle = ({ title, highlight, sub, action, center }: { title: string; highlight?: string; sub?: string; action?: ReactNode; center?: boolean }) => (
  <div className={cn("ui-section-title", center && "is-center")}>
    <div>
      <h2>{title} {highlight && <span className="ui-accent">{highlight}</span>}</h2>
      {sub && <p>{sub}</p>}
    </div>
    {action}
  </div>
);

export const Toggle = ({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label?: string; disabled?: boolean }) => (
  <button type="button" role="switch" disabled={disabled} aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className={cn("ui-toggle", checked && "is-on")}>
    <span className="ui-toggle__knob" />
  </button>
);

export const Checkbox = ({ checked, onChange, label, count }: { checked: boolean; onChange: (v: boolean) => void; label: string; count?: number }) => (
  <label className="ui-check">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    <span className="ui-check__label">{label}</span>
    {count !== undefined && <span className="ui-muted">({count.toLocaleString()})</span>}
  </label>
);

export const ProgressBar = ({ value, className }: { value: number; className?: string }) => (
  <div className={cn("ui-progress", className)}>
    <div className="ui-progress__bar" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
  </div>
);
