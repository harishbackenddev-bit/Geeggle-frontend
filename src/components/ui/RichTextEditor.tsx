import { useEffect, useRef } from "react";
import { Bold, Italic, Link2, List, ListOrdered, Underline } from "lucide-react";

/** Minimal contentEditable editor: B / I / U / lists / link. Emits HTML (server sanitises). */
export const RichTextEditor = ({ value, onChange, placeholder = "Describe the job…" }: { value: string; onChange: (html: string) => void; placeholder?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ref.current && ref.current.innerHTML !== value) ref.current.innerHTML = value; }, []); // initial only
  const cmd = (c: string, arg?: string) => { ref.current?.focus(); document.execCommand(c, false, arg); onChange(ref.current?.innerHTML || ""); };
  const tools = [
    { i: Bold, c: "bold" }, { i: Italic, c: "italic" }, { i: Underline, c: "underline" },
    { i: List, c: "insertUnorderedList" }, { i: ListOrdered, c: "insertOrderedList" },
  ];
  return (
    <div className="ui-rte">
      <div className="ui-rte__bar">
        {tools.map(({ i: Icon, c }) => <button key={c} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => cmd(c)} aria-label={c}><Icon size={16} /></button>)}
        <button type="button" aria-label="Link" onMouseDown={(e) => e.preventDefault()} onClick={() => { const u = prompt("Link URL (https://…)"); if (u && /^https?:\/\//.test(u)) cmd("createLink", u); }}><Link2 size={16} /></button>
      </div>
      <div ref={ref} contentEditable suppressContentEditableWarning data-placeholder={placeholder} onInput={() => onChange(ref.current?.innerHTML || "")} className="ui-rte__body" />
    </div>
  );
};
