import { ChangeEvent, DragEvent, useRef, useState } from "react";
import { UploadCloud, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Drag & drop file picker with type/size validation (job attachments, portfolio) */
export const FileDropzone = ({ files, onChange, accept = ".pdf,.doc,.docx,.jpg,.jpeg,.png", maxMb = 10, multiple = true, hint = "PDF, DOC, JPG, PNG up to 10MB each", onError }: {
  files: File[]; onChange: (f: File[]) => void; accept?: string; maxMb?: number; multiple?: boolean; hint?: string; onError?: (m: string) => void;
}) => {
  const ref = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const take = (list: FileList | null) => {
    if (!list) return;
    const ok: File[] = [];
    Array.from(list).forEach((f) => (f.size > maxMb * 1024 * 1024 ? onError?.(`${f.name} is larger than ${maxMb}MB`) : ok.push(f)));
    onChange(multiple ? [...files, ...ok] : ok.slice(0, 1));
  };
  return (
    <div>
      <div onClick={() => ref.current?.click()} onDragOver={(e: DragEvent) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e: DragEvent) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}
        className={cn("flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition", over ? "border-brand-500 bg-brand-50" : "border-brand-200 hover:bg-brand-50/50")}>
        <UploadCloud className="mb-2 h-8 w-8 text-brand-600" />
        <p className="text-sm font-semibold">Drag & drop files here, or <span className="text-brand-600">browse</span></p>
        <p className="mt-1 text-xs text-ink-mute">{hint}</p>
        <input ref={ref} type="file" hidden multiple={multiple} accept={accept} onChange={(e: ChangeEvent<HTMLInputElement>) => { take(e.target.files); e.target.value = ""; }} />
      </div>
      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((f, i) => (
            <li key={i} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm">
              <span className="truncate">{f.name} <span className="text-ink-mute">({(f.size / 1024).toFixed(0)} KB)</span></span>
              <button onClick={() => onChange(files.filter((_, j) => j !== i))}><X className="h-4 w-4" /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
