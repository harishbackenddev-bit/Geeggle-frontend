import { ReactNode, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const AccordionItem = ({ title, children, open, onToggle }: { title: string; children: ReactNode; open: boolean; onToggle: () => void }) => (
  <div className={cn("ui-accordion__item", open && "is-open")}>
    <button type="button" onClick={onToggle} className="ui-accordion__head">
      <span>{title}</span>
      <ChevronDown size={20} className="ui-accordion__chev" />
    </button>
    {open && <div className="ui-accordion__body">{children}</div>}
  </div>
);

export const Accordion = ({ items, allOpen }: { items: { id: string; title: string; body: ReactNode }[]; allOpen?: boolean }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return <div className="ui-accordion">{items.map((i) => <AccordionItem key={i.id} title={i.title} open={!!allOpen || openId === i.id} onToggle={() => setOpenId(openId === i.id ? null : i.id)}>{i.body}</AccordionItem>)}</div>;
};
