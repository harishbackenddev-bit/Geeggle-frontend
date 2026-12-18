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
      <div className="ui-taginput">
        {value.map((t) => (
          <span key={t} className="ui-taginput__chip">
            {t}<button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((x) => x !== t))}><X size={12} /></button>
          </span>
        ))}
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKey} onBlur={add} placeholder={value.length ? "" : placeholder} />
      </div>
    </Field>
  );
};
