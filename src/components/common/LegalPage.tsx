import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LegalSection { icon: ReactNode; title: string; summary: string; details?: string[] }

/** Shared layout for Terms / Privacy / Cookies: banner, last-updated, expandable section cards, contact note. */
const LegalPage = ({ title, subtitle, icon, updated, intro, sections, footer, children }: {
  title: string; subtitle: string; icon: ReactNode; updated: string; intro?: string; sections: LegalSection[]; footer?: ReactNode; children?: ReactNode;
}) => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="container page-body legal">
      <div className="legal__banner">
        <div><h1>{title}</h1><p>{subtitle}</p></div>
        <div className="legal__banner-icon">{icon}</div>
      </div>
      <p className="legal__updated"><Calendar size={16} />Last Updated: {updated}</p>
      {intro && <p className="legal__intro">{intro}</p>}
      <div className="legal__list">
        {sections.map((s, i) => {
          const expandable = !!s.details?.length;
          const isOpen = open === i;
          return (
            <div key={s.title} className={cn("legal__item", isOpen && "is-open")}>
              <button type="button" className="legal__head" onClick={() => expandable && setOpen(isOpen ? null : i)} aria-expanded={expandable ? isOpen : undefined} disabled={!expandable}>
                <span className="legal__icon">{s.icon}</span>
                <span className="legal__text"><b>{i + 1}. {s.title}</b><span>{s.summary}</span></span>
                {expandable && <ChevronDown size={20} className="legal__chev" />}
              </button>
              {expandable && isOpen && <div className="legal__body">{s.details!.map((d, j) => <p key={j}>{d}</p>)}</div>}
            </div>
          );
        })}
      </div>
      {children}
      <div className="legal__note">{footer ?? <>If you have any questions, please <Link to="/contact">contact our support team</Link>.</>}</div>
    </div>
  );
};
export default LegalPage;
