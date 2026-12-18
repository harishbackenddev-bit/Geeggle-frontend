import { ButtonHTMLAttributes, forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "soft" | "danger" | "lime";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant; size?: Size; loading?: boolean; full?: boolean;
}

/** Styles: .ui-btn, .ui-btn--{variant}, .ui-btn--{size}, .ui-btn--full  (styles/app-ui.css) */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ variant = "primary", size = "lg", loading, full, className, children, disabled, ...rest }, ref) => (
  <button ref={ref} disabled={disabled || loading}
    className={cn("ui-btn", `ui-btn--${variant}`, `ui-btn--${size}`, full && "ui-btn--full", className)} {...rest}>
    {loading && <Loader2 className="ui-spin" size={16} />}
    {children}
  </button>
));
export default Button;
