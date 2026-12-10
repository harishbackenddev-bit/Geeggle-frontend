import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const Pagination = ({ page, pages, onChange }: { page: number; pages: number; onChange: (p: number) => void }) => {
  if (pages <= 1) return null;
  const nums: (number | "…")[] = [];
  for (let i = 1; i <= pages; i++) if (i <= 5 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== "…") nums.push("…");
  return (
    <div className="flex items-center justify-center gap-2 py-6">
      <button disabled={page === 1} onClick={() => onChange(page - 1)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 disabled:opacity-40"><ChevronLeft className="h-4 w-4" /></button>
      {nums.map((n, i) => n === "…" ? <span key={i} className="px-1 text-ink-mute">…</span> : (
        <button key={i} onClick={() => onChange(n)} className={cn("h-9 w-9 rounded-lg text-sm font-semibold", n === page ? "gradient-green text-white" : "hover:bg-slate-100")}>{n}</button>
      ))}
      <button disabled={page === pages} onClick={() => onChange(page + 1)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 disabled:opacity-40"><ChevronRight className="h-4 w-4" /></button>
    </div>
  );
};
