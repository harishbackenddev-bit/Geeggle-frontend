import { InputHTMLAttributes, ReactNode, forwardRef, SelectHTMLAttributes, TextareaHTMLAttributes, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export const Field = ({ label, required, hint, error, children, className }: { label?: string; required?: boolean; hint?: string; error?: string; children: ReactNode; className?: string }) => (
  <label className={cn("block", className)}>
    {label && <span className="mb-1.5 block text-sm font-semibold text-ink">{label}{required && <span className="text-red-500"> *</span>}</span>}
    {children}
    {hint && !error && <span className="mt-1 block text-xs text-ink-mute">{hint}</span>}
    {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
  </label>
);

interface InputProps extends InputHTMLAttributes<HTMLInputElement> { label?: string; icon?: ReactNode; error?: string; hint?: string; right?: ReactNode }
export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, icon, error, hint, right, className, required, ...rest }, ref) => (
  <Field label={label} required={required} error={error} hint={hint}>
    <div className="relative">
      {icon && <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute">{icon}</span>}
      <input ref={ref} required={required} className={cn("input-base", icon && "pl-10", right && "pr-24", error && "border-red-400", className)} {...rest} />
      {right && <span className="absolute right-3 top-1/2 -translate-y-1/2">{right}</span>}
    </div>
  </Field>
));

export const PasswordInput = ({ label = "Password", ...rest }: Omit<InputProps, "type">) => {
  const [show, setShow] = useState(false);
  return (
    <Input label={label} type={show ? "text" : "password"} {...rest}
      right={<button type="button" onClick={() => setShow((s) => !s)} className="text-ink-mute hover:text-ink" aria-label="Toggle password">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>} />
  );
};

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> { label?: string; options: (string | { label: string; value: string })[]; placeholder?: string; icon?: ReactNode }
export const Select = ({ label, options, placeholder, icon, className, required, ...rest }: SelectProps) => (
  <Field label={label} required={required}>
    <div className="relative">
      {icon && <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute">{icon}</span>}
      <select className={cn("input-base appearance-none", icon && "pl-10", className)} {...rest}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => typeof o === "string" ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  </Field>
);

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> { label?: string; maxChars?: number }
export const Textarea = ({ label, maxChars, value, className, required, ...rest }: TextareaProps) => (
  <Field label={label} required={required}>
    <div className="relative">
      <textarea value={value} maxLength={maxChars} rows={4} className={cn("input-base resize-none pb-7", className)} {...rest} />
      {maxChars && <span className="absolute bottom-2 right-3 text-xs text-ink-mute">{String(value ?? "").length} / {maxChars}</span>}
    </div>
  </Field>
);
