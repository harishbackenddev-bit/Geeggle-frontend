import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const Pagination = ({ page, pages, onChange }: { page: number; pages: number; onChange: (p: number) => void }) => {
  if (pages <= 1) return null;
  const nums: (number | "…")[] = [];
  for (let i = 1; i <= pages; i++) if (i <= 5 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== "…") nums.push("…");
  return (
    <div className="ui-pagination">
      <button disabled={page === 1} onClick={() => onChange(page - 1)} className="ui-pagination__btn" aria-label="Previous"><ChevronLeft size={16} /></button>
      {nums.map((n, i) => n === "…" ? <span key={i} className="ui-pagination__gap">…</span> : (
        <button key={i} onClick={() => onChange(n)} className={cn("ui-pagination__num", n === page && "is-active")}>{n}</button>
      ))}
      <button disabled={page === pages} onClick={() => onChange(page + 1)} className="ui-pagination__btn" aria-label="Next"><ChevronRight size={16} /></button>
    </div>
  );
};
