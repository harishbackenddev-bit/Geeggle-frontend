import { ReactNode } from "react";
import { BadgeCheck, Check, Loader2, Star } from "lucide-react";
import { cn, initials, assetUrl } from "@/lib/utils";

export const Spinner = ({ className }: { className?: string }) => <Loader2 className={cn("h-5 w-5 animate-spin text-brand-600", className)} />;
export const PageLoader = () => <div className="flex min-h-[40vh] items-center justify-center"><Spinner className="h-8 w-8" /></div>;

export const Card = ({ children, className, tint }: { children: ReactNode; className?: string; tint?: boolean }) => (
  <div className={cn(tint ? "tint-card" : "card", "p-5", className)}>{children}</div>
);

export const Avatar = ({ src, name, size = 40, online, square }: { src?: string; name?: string; size?: number; online?: boolean; square?: boolean }) => (
  <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
    {src ? <img src={assetUrl(src)} alt={name} className={cn("h-full w-full object-cover", square ? "rounded-xl" : "rounded-full")} />
      : <span className={cn("flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-400 to-brand-700 font-bold text-white", square ? "rounded-xl" : "rounded-full")} style={{ fontSize: size / 2.8 }}>{initials(name)}</span>}
    {online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-brand-500" />}
  </span>
);

/** Square company logo with initial fallback */
export const CompanyLogo = ({ name, logo, size = 48 }: { name?: string; logo?: string; size?: number }) => (
  <Avatar src={logo} name={name || "?"} size={size} square />
);

export const Badge = ({ children, tone = "green", className }: { children: ReactNode; tone?: "green" | "blue" | "yellow" | "red" | "gray" | "purple"; className?: string }) => {
  const tones = { green: "bg-brand-100 text-brand-700", blue: "bg-sky-100 text-sky-700", yellow: "bg-amber-100 text-amber-700", red: "bg-red-100 text-red-600", gray: "bg-slate-100 text-slate-600", purple: "bg-violet-100 text-violet-700" };
  return <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold", tones[tone], className)}>{children}</span>;
};

const STATUS_TONE: Record<string, any> = {
  Active: "green", "In Review": "green", Interview: "blue", Offered: "yellow", Hired: "green", Rejected: "red", Closed: "gray", Paused: "yellow", Draft: "gray",
  Applied: "blue", Shortlisted: "purple", "In Progress": "green", Ongoing: "green", Completed: "green", Upcoming: "blue",
};
export const StatusBadge = ({ status }: { status: string }) => <Badge tone={STATUS_TONE[status] || "gray"}>{status}</Badge>;

export const VerifiedBadge = ({ className }: { className?: string }) => <BadgeCheck className={cn("h-4 w-4 fill-brand-600 text-white", className)} />;

export const Rating = ({ value = 0, count }: { value?: number; count?: number }) => (
  <span className="inline-flex items-center gap-1 text-sm">
    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
    <b className="text-amber-600">{value.toFixed(1)}</b>
    {count !== undefined && <span className="text-ink-soft">({count} reviews)</span>}
  </span>
);

export const StarRow = ({ n = 5 }: { n?: number }) => <span className="flex">{Array.from({ length: n }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</span>;

export const SkillTags = ({ skills = [], max = 5, size = "md" }: { skills?: string[]; max?: number; size?: "sm" | "md" }) => (
  <div className="flex flex-wrap gap-2">
    {skills.slice(0, max).map((s) => <span key={s} className={cn("rounded-full bg-brand-50 font-medium text-brand-800", size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3.5 py-1 text-xs")}>{s}</span>)}
    {skills.length > max && <span className="px-1 text-xs text-ink-mute">+{skills.length - max}</span>}
  </div>
);

export const PricePill = ({ children }: { children: ReactNode }) => <span className="whitespace-nowrap rounded-full bg-brand-100 px-3.5 py-1.5 text-sm font-bold text-brand-800">{children}</span>;

export const EmptyState = ({ title, text, action }: { title: string; text?: string; action?: ReactNode }) => (
  <div className="flex flex-col items-center justify-center rounded-xl2 border border-dashed border-brand-200 bg-brand-50/40 px-6 py-12 text-center">
    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-700"><Check className="h-6 w-6" /></div>
    <h3 className="text-lg font-bold">{title}</h3>
    {text && <p className="mt-1 max-w-sm text-sm text-ink-soft">{text}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const SectionTitle = ({ title, highlight, sub, action, center }: { title: string; highlight?: string; sub?: string; action?: ReactNode; center?: boolean }) => (
  <div className={cn("mb-6 flex items-end justify-between gap-4", center && "flex-col items-center text-center")}>
    <div>
      <h2 className="text-2xl font-extrabold sm:text-3xl">{title} {highlight && <span className="text-brand-600">{highlight}</span>}</h2>
      {sub && <p className="mt-1 text-sm text-ink-soft">{sub}</p>}
    </div>
    {action}
  </div>
);

export const Toggle = ({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) => (
  <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
    className={cn("relative h-7 w-12 shrink-0 rounded-full transition", checked ? "bg-brand-600" : "bg-slate-300")}>
    <span className={cn("absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all", checked ? "left-[22px]" : "left-0.5")} />
  </button>
);

export const Checkbox = ({ checked, onChange, label, count }: { checked: boolean; onChange: (v: boolean) => void; label: string; count?: number }) => (
  <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 rounded border-slate-300 accent-brand-600" />
    <span className="flex-1">{label}</span>
    {count !== undefined && <span className="text-ink-mute">({count.toLocaleString()})</span>}
  </label>
);

export const ProgressBar = ({ value, className }: { value: number; className?: string }) => (
  <div className={cn("h-2.5 w-full overflow-hidden rounded-full bg-slate-100", className)}>
    <div className="gradient-green h-full rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
  </div>
);
