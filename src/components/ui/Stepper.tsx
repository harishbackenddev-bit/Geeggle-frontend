import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Wizard stepper (Profile Setup 4 steps, Post a Job 3 steps) */
export const Stepper = ({ steps, current }: { steps: string[]; current: number }) => (
  <ol className="flex items-center">
    {steps.map((s, i) => {
      const done = i < current, active = i === current;
      return (
        <li key={s} className="flex flex-1 items-center last:flex-none">
          <div className="flex items-center gap-2.5">
            <span className={cn("flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-bold", done ? "border-brand-600 bg-brand-600 text-white" : active ? "border-brand-600 bg-white text-brand-700" : "border-slate-200 bg-white text-ink-mute")}>
              {done ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span className={cn("hidden text-sm font-semibold sm:block", active || done ? "text-ink" : "text-ink-mute")}>{s}</span>
          </div>
          {i < steps.length - 1 && <span className={cn("mx-3 h-0.5 flex-1 rounded", done ? "bg-brand-600" : "bg-slate-200")} />}
        </li>
      );
    })}
  </ol>
);

export type TrackState = "done" | "current" | "pending" | "failed";
/** Horizontal status tracker (Applied → In Review → Interview → Offered) */
export const StatusTracker = ({ steps }: { steps: { label: string; state: TrackState }[] }) => (
  <div className="flex items-start">
    {steps.map((s, i) => (
      <div key={s.label} className="flex items-start">
        <div className="flex w-16 flex-col items-center gap-1">
          <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border-2",
            s.state === "done" && "border-brand-600 bg-brand-600 text-white", s.state === "current" && "border-brand-600 bg-white",
            s.state === "pending" && "border-slate-200 bg-slate-200", s.state === "failed" && "border-red-500 bg-white text-red-500")}>
            {s.state === "done" && <Check className="h-3.5 w-3.5" />}
            {s.state === "current" && <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />}
            {s.state === "failed" && <X className="h-3.5 w-3.5" />}
          </span>
          <span className="text-[11px] text-ink-soft">{s.label}</span>
        </div>
        {i < steps.length - 1 && <span className={cn("mt-3 h-0.5 w-5", s.state === "done" ? "bg-brand-600" : "bg-slate-200")} />}
      </div>
    ))}
  </div>
);
