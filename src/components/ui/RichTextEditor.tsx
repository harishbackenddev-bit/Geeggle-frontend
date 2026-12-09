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
    <div className="overflow-hidden rounded-xl border border-slate-200 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
      <div className="flex gap-1 border-b border-slate-100 bg-slate-50 p-1.5">
        {tools.map(({ i: Icon, c }) => <button key={c} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => cmd(c)} className="rounded-lg p-2 hover:bg-white"><Icon className="h-4 w-4" /></button>)}
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { const u = prompt("Link URL (https://…)"); if (u && /^https?:\/\//.test(u)) cmd("createLink", u); }} className="rounded-lg p-2 hover:bg-white"><Link2 className="h-4 w-4" /></button>
      </div>
      <div ref={ref} contentEditable suppressContentEditableWarning data-placeholder={placeholder} onInput={() => onChange(ref.current?.innerHTML || "")}
        className="prose-sm min-h-[160px] px-4 py-3 text-sm outline-none empty:before:text-ink-mute empty:before:content-[attr(data-placeholder)] [&_a]:text-brand-600 [&_li]:ml-5 [&_ol]:list-decimal [&_ul]:list-disc" />
    </div>
  );
};
