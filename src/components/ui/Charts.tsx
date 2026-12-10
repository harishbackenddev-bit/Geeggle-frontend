import { ReactNode } from "react";

export interface Slice { label: string; value: number; color: string }

/** SVG donut with centred label (Application Summary, Hiring Progress, Work Overview) */
export const Donut = ({ slices, total, label, size = 130, stroke = 16 }: { slices: Slice[]; total?: number; label: string; size?: number; stroke?: number }) => {
  const sum = slices.reduce((n, s) => n + s.value, 0);
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
        {sum > 0 && slices.map((s) => {
          const len = (s.value / sum) * c;
          const el = <circle key={s.label} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color} strokeWidth={stroke} strokeDasharray={`${Math.max(0, len - 3)} ${c}`} strokeDashoffset={-offset} strokeLinecap="round" />;
          offset += len;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-extrabold leading-none">{total ?? sum}</span>
        <span className="mt-1 text-xs text-ink-soft">{label}</span>
      </div>
    </div>
  );
};

export const Legend = ({ slices }: { slices: Slice[] }) => (
  <ul className="space-y-2 text-sm">
    {slices.map((s) => (
      <li key={s.label} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} /><span className="flex-1">{s.label}</span><b>{s.value}</b></li>
    ))}
  </ul>
);

export const DonutWithLegend = ({ slices, label, total }: { slices: Slice[]; label: string; total?: number }): ReactNode => (
  <div className="flex items-center gap-6"><Donut slices={slices} label={label} total={total} /><div className="flex-1"><Legend slices={slices} /></div></div>
);
