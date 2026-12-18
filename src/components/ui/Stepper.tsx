import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Wizard stepper (Profile Setup 4 steps, Post a Job 3 steps) */
export const Stepper = ({ steps, current }: { steps: string[]; current: number }) => (
  <ol className="ui-stepper">
    {steps.map((s, i) => {
      const done = i < current, active = i === current;
      return (
        <li key={s} className="ui-stepper__item">
          <div className="ui-stepper__node">
            <span className={cn("ui-stepper__dot", done && "is-done", active && "is-active")}>{done ? <Check size={16} /> : i + 1}</span>
            <span className={cn("ui-stepper__label", (active || done) && "is-on")}>{s}</span>
          </div>
          {i < steps.length - 1 && <span className={cn("ui-stepper__line", done && "is-done")} />}
        </li>
      );
    })}
  </ol>
);

export type TrackState = "done" | "current" | "pending" | "failed";
/** Horizontal status tracker (Applied → In Review → Interview → Offered) */
export const StatusTracker = ({ steps }: { steps: { label: string; state: TrackState }[] }) => (
  <div className="ui-tracker">
    {steps.map((s, i) => (
      <div key={s.label} className="ui-tracker__step">
        <div className="ui-tracker__node">
          <span className={cn("ui-tracker__dot", `is-${s.state}`)}>
            {s.state === "done" && <Check size={14} />}
            {s.state === "current" && <span className="ui-tracker__core" />}
            {s.state === "failed" && <X size={14} />}
          </span>
          <span className="ui-tracker__label">{s.label}</span>
        </div>
        {i < steps.length - 1 && <span className={cn("ui-tracker__line", s.state === "done" && "is-done")} />}
      </div>
    ))}
  </div>
);
