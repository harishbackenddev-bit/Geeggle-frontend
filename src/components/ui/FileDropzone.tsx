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
        className={cn("ui-dropzone", over && "is-over")}>
        <UploadCloud size={32} />
        <p className="ui-dropzone__title">Drag &amp; drop files here, or <span className="ui-accent">browse</span></p>
        <p className="ui-dropzone__hint">{hint}</p>
        <input ref={ref} type="file" hidden multiple={multiple} accept={accept} onChange={(e: ChangeEvent<HTMLInputElement>) => { take(e.target.files); e.target.value = ""; }} />
      </div>
      {files.length > 0 && (
        <ul className="ui-filelist">
          {files.map((f, i) => (
            <li key={i}>
              <span className="ui-filelist__name">{f.name} <span className="ui-muted">({(f.size / 1024).toFixed(0)} KB)</span></span>
              <button type="button" className="ui-icon-link" aria-label="Remove" onClick={() => onChange(files.filter((_, j) => j !== i))}><X size={16} /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
