import { ButtonHTMLAttributes, forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "soft" | "danger" | "lime";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant; size?: Size; loading?: boolean; full?: boolean;
}

const variants: Record<Variant, string> = {
  primary: "gradient-green text-white shadow-sm hover:brightness-110",
  outline: "border border-brand-600 text-brand-700 bg-white hover:bg-brand-50",
  ghost: "text-ink hover:bg-slate-100",
  soft: "bg-brand-50 text-brand-700 hover:bg-brand-100",
  danger: "border border-red-200 text-red-600 bg-white hover:bg-red-50",
  lime: "bg-brand-lime text-brand-900 hover:brightness-95",
};
const sizes: Record<Size, string> = { sm: "px-3.5 py-1.5 text-xs", md: "px-5 py-2.5 text-sm", lg: "px-7 py-3 text-base" };

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ variant = "primary", size = "md", loading, full, className, children, disabled, ...rest }, ref) => (
  <button ref={ref} disabled={disabled || loading}
    className={cn("inline-flex items-center justify-center gap-2 rounded-full font-semibold transition disabled:cursor-not-allowed disabled:opacity-60", variants[variant], sizes[size], full && "w-full", className)} {...rest}>
    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
    {children}
  </button>
));
export default Button;
