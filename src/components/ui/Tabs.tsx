import { cn } from "@/lib/utils";

export interface TabItem { key: string; label: string; count?: number }

/** Underlined tabs (My Applications, Saved Items, My Jobs, Profile tabs) */
export const Tabs = ({ items, value, onChange, className }: { items: TabItem[]; value: string; onChange: (k: string) => void; className?: string }) => (
  <div className={cn("ui-tabs", className)}>
    {items.map((t) => (
      <button key={t.key} onClick={() => onChange(t.key)} className={cn("ui-tabs__item", value === t.key && "is-active")}>
        {t.label}{t.count !== undefined && ` (${t.count})`}
      </button>
    ))}
  </div>
);

/** Pill tabs (Messages: All / Unread / Archived, Login / Sign Up) */
export const PillTabs = ({ items, value, onChange, className }: { items: TabItem[]; value: string; onChange: (k: string) => void; className?: string }) => (
  <div className={cn("ui-pilltabs", className)}>
    {items.map((t) => (
      <button key={t.key} onClick={() => onChange(t.key)} className={cn("ui-pilltabs__item", value === t.key && "is-active")}>
        {t.label}{t.count !== undefined && ` (${t.count})`}
      </button>
    ))}
  </div>
);
