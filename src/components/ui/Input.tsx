import { InputHTMLAttributes, ReactNode, forwardRef, SelectHTMLAttributes, TextareaHTMLAttributes, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export const Field = ({ label, required, hint, error, children, className }: { label?: string; required?: boolean; hint?: string; error?: string; children: ReactNode; className?: string }) => (
  <label className={cn("ui-field", className)}>
    {label && <span className="ui-field__label">{label}{required && <span className="ui-required"> *</span>}</span>}
    {children}
    {hint && !error && <span className="ui-field__hint">{hint}</span>}
    {error && <span className="ui-field__error">{error}</span>}
  </label>
);

interface InputProps extends InputHTMLAttributes<HTMLInputElement> { label?: string; icon?: ReactNode; error?: string; hint?: string; right?: ReactNode }
export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, icon, error, hint, right, className, required, ...rest }, ref) => (
  <Field label={label} required={required} error={error} hint={hint}>
    <div className="ui-input-wrap">
      {icon && <span className="ui-input-wrap__icon">{icon}</span>}
      <input ref={ref} required={required} className={cn("ui-input", icon && "has-icon", right && "has-right", error && "is-invalid", className)} {...rest} />
      {right && <span className="ui-input-wrap__right">{right}</span>}
    </div>
  </Field>
));

export const PasswordInput = ({ label = "Password", ...rest }: Omit<InputProps, "type">) => {
  const [show, setShow] = useState(false);
  return (
    <Input label={label} type={show ? "text" : "password"} {...rest}
      right={<button type="button" onClick={() => setShow((s) => !s)} className="ui-icon-link" aria-label="Toggle password">{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>} />
  );
};

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> { label?: string; options: (string | { label: string; value: string })[]; placeholder?: string; icon?: ReactNode }
export const Select = ({ label, options, placeholder, icon, className, required, ...rest }: SelectProps) => (
  <Field label={label} required={required}>
    <div className="ui-input-wrap">
      {icon && <span className="ui-input-wrap__icon">{icon}</span>}
      <select className={cn("ui-input ui-select", icon && "has-icon", className)} {...rest}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => typeof o === "string" ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  </Field>
);

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> { label?: string; maxChars?: number }
export const Textarea = ({ label, maxChars, value, className, required, ...rest }: TextareaProps) => (
  <Field label={label} required={required}>
    <div className="ui-input-wrap">
      <textarea value={value} maxLength={maxChars} rows={4} className={cn("ui-input ui-textarea", className)} {...rest} />
      {maxChars && <span className="ui-textarea__count">{String(value ?? "").length} / {maxChars}</span>}
    </div>
  </Field>
);
