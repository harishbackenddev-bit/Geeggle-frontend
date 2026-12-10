import { ReactNode, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const AccordionItem = ({ title, children, open, onToggle }: { title: string; children: ReactNode; open: boolean; onToggle: () => void }) => (
  <div className={cn("rounded-xl border transition", open ? "border-brand-200 bg-brand-50/60" : "border-slate-100 bg-white")}>
    <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
      <span className={cn("font-bold", open && "text-brand-700")}>{title}</span>
      <ChevronDown className={cn("h-5 w-5 shrink-0 transition", open && "rotate-180")} />
    </button>
    {open && <div className="px-5 pb-4 text-sm leading-relaxed text-ink-soft">{children}</div>}
  </div>
);

export const Accordion = ({ items, allOpen }: { items: { id: string; title: string; body: ReactNode }[]; allOpen?: boolean }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return <div className="space-y-3">{items.map((i) => <AccordionItem key={i.id} title={i.title} open={!!allOpen || openId === i.id} onToggle={() => setOpenId(openId === i.id ? null : i.id)}>{i.body}</AccordionItem>)}</div>;
};
