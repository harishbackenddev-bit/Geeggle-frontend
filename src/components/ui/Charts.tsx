import { ReactNode } from "react";

export interface Slice { label: string; value: number; color: string }

/** SVG donut with centred label (Application Summary, Hiring Progress, Work Overview) */
export const Donut = ({ slices, total, label, size = 130, stroke = 16 }: { slices: Slice[]; total?: number; label: string; size?: number; stroke?: number }) => {
  const sum = slices.reduce((n, s) => n + s.value, 0);
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="ui-donut" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
        {sum > 0 && slices.map((s) => {
          const len = (s.value / sum) * c;
          const el = <circle key={s.label} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color} strokeWidth={stroke} strokeDasharray={`${Math.max(0, len - 3)} ${c}`} strokeDashoffset={-offset} strokeLinecap="round" />;
          offset += len;
          return el;
        })}
      </svg>
      <div className="ui-donut__center">
        <span className="ui-donut__value">{total ?? sum}</span>
        <span className="ui-donut__label">{label}</span>
      </div>
    </div>
  );
};

export const Legend = ({ slices }: { slices: Slice[] }) => (
  <ul className="ui-legend">
    {slices.map((s) => (
      <li key={s.label}><span className="ui-legend__dot" style={{ background: s.color }} /><span className="ui-legend__label">{s.label}</span><b>{s.value}</b></li>
    ))}
  </ul>
);

export const DonutWithLegend = ({ slices, label, total }: { slices: Slice[]; label: string; total?: number }): ReactNode => (
  <div className="ui-donut-row"><Donut slices={slices} label={label} total={total} /><div className="ui-donut-row__legend"><Legend slices={slices} /></div></div>
);
