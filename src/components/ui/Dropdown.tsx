import { ReactNode, useEffect, useRef, useState } from "react";
import { ChevronDown, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusBadge } from "./Misc";

/** Generic click-outside popover */
export const Popover = ({ trigger, children, align = "right", className }: { trigger: ReactNode; children: (close: () => void) => ReactNode; align?: "left" | "right"; className?: string }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <div ref={ref} className="relative">
      <div onClick={() => setOpen((o) => !o)} className="cursor-pointer">{trigger}</div>
      {open && <div className={cn("absolute top-full z-40 mt-2 min-w-[11rem] rounded-xl border border-slate-100 bg-white p-1.5 shadow-pop", align === "right" ? "right-0" : "left-0", className)}>{children(() => setOpen(false))}</div>}
    </div>
  );
};

export interface MenuAction { label: string; onClick: () => void; danger?: boolean; icon?: ReactNode }

/** ⋮ row menu */
export const ActionMenu = ({ actions }: { actions: MenuAction[] }) => (
  <Popover trigger={<span className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-100"><MoreVertical className="h-4 w-4" /></span>}>
    {(close) => actions.map((a) => (
      <button key={a.label} onClick={() => { a.onClick(); close(); }} className={cn("flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-brand-50", a.danger && "text-red-600 hover:bg-red-50")}>{a.icon}{a.label}</button>
    ))}
  </Popover>
);

/** Status pill that opens a dropdown (My Jobs: Active / Paused / Closed) */
export const StatusDropdown = ({ value, options, onChange }: { value: string; options: string[]; onChange: (v: string) => void }) => (
  <Popover align="left" trigger={<span className="inline-flex items-center gap-1"><StatusBadge status={value} /><ChevronDown className="h-3.5 w-3.5 text-ink-mute" /></span>}>
    {(close) => options.map((o) => (
      <button key={o} onClick={() => { onChange(o); close(); }} className={cn("block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-brand-50", o === value && "font-bold text-brand-700")}>{o}</button>
    ))}
  </Popover>
);
