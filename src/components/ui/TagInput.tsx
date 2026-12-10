import { KeyboardEvent, useState } from "react";
import { X } from "lucide-react";
import { Field } from "./Input";

/** Type + Enter/comma to add skill chips */
export const TagInput = ({ label, value, onChange, placeholder = "Type a skill and press Enter", required }: { label?: string; value: string[]; onChange: (v: string[]) => void; placeholder?: string; required?: boolean }) => {
  const [text, setText] = useState("");
  const add = () => { const t = text.trim().replace(/,$/, ""); if (t && !value.includes(t)) onChange([...value, t]); setText(""); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); }
    else if (e.key === "Backspace" && !text && value.length) onChange(value.slice(0, -1));
  };
  return (
    <Field label={label} required={required}>
      <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2.5 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
        {value.map((t) => (
          <span key={t} className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800">
            {t}<button type="button" onClick={() => onChange(value.filter((x) => x !== t))}><X className="h-3 w-3" /></button>
          </span>
        ))}
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKey} onBlur={add} placeholder={value.length ? "" : placeholder} className="min-w-[8rem] flex-1 bg-transparent px-1 text-sm outline-none" />
      </div>
    </Field>
  );
};
