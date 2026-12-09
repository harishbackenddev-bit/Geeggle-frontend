import { cn } from "@/lib/utils";

export interface TabItem { key: string; label: string; count?: number }

/** Underlined tabs (My Applications, Saved Items, My Jobs, Profile tabs) */
export const Tabs = ({ items, value, onChange, className }: { items: TabItem[]; value: string; onChange: (k: string) => void; className?: string }) => (
  <div className={cn("flex gap-6 overflow-x-auto border-b border-slate-100", className)}>
    {items.map((t) => (
      <button key={t.key} onClick={() => onChange(t.key)}
        className={cn("-mb-px whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-semibold transition", value === t.key ? "border-brand-600 text-brand-700" : "border-transparent text-ink-soft hover:text-ink")}>
        {t.label}{t.count !== undefined && ` (${t.count})`}
      </button>
    ))}
  </div>
);

/** Pill tabs (Messages: All / Unread / Archived, Login / Sign Up) */
export const PillTabs = ({ items, value, onChange, className }: { items: TabItem[]; value: string; onChange: (k: string) => void; className?: string }) => (
  <div className={cn("flex gap-2", className)}>
    {items.map((t) => (
      <button key={t.key} onClick={() => onChange(t.key)}
        className={cn("rounded-full px-4 py-1.5 text-sm font-semibold transition", value === t.key ? "bg-brand-100 text-brand-700" : "text-ink-soft hover:bg-slate-100")}>
        {t.label}{t.count !== undefined && ` (${t.count})`}
      </button>
    ))}
  </div>
);
