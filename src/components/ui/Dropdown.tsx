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
    <div ref={ref} className="ui-popover">
      <div onClick={() => setOpen((o) => !o)} className="ui-popover__trigger">{trigger}</div>
      {open && <div className={cn("ui-popover__panel", align === "right" ? "is-right" : "is-left", className)}>{children(() => setOpen(false))}</div>}
    </div>
  );
};

export interface MenuAction { label: string; onClick: () => void; danger?: boolean; icon?: ReactNode }

/** ⋮ row menu */
export const ActionMenu = ({ actions }: { actions: MenuAction[] }) => (
  <Popover trigger={<span className="ui-icon-btn"><MoreVertical size={16} /></span>}>
    {(close) => actions.map((a) => (
      <button key={a.label} onClick={() => { a.onClick(); close(); }} className={cn("ui-menu-item", a.danger && "is-danger")}>{a.icon}{a.label}</button>
    ))}
  </Popover>
);

/** Status pill that opens a dropdown (My Jobs: Active / Paused / Closed) */
export const StatusDropdown = ({ value, options, onChange }: { value: string; options: string[]; onChange: (v: string) => void }) => (
  <Popover align="left" trigger={<span className="ui-status-trigger"><StatusBadge status={value} /><ChevronDown size={14} /></span>}>
    {(close) => options.map((o) => (
      <button key={o} onClick={() => { onChange(o); close(); }} className={cn("ui-menu-item", o === value && "is-current")}>{o}</button>
    ))}
  </Popover>
);
