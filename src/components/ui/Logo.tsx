import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export const LogoMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={cn("h-9 w-9", className)} aria-hidden>
    <defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4ade80" /><stop offset="1" stopColor="#166534" /></linearGradient></defs>
    <path d="M50 20a21 21 0 1 0 3 17H34v-7h12" fill="none" stroke="url(#gg)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Logo = ({ light, to = "/" }: { light?: boolean; to?: string }) => (
  <Link to={to} className="inline-flex items-center gap-1.5">
    <LogoMark />
    <span className={cn("text-2xl font-extrabold tracking-tight", light ? "text-white" : "text-ink")}>Geeggle<sup className="text-[9px]">®</sup></span>
  </Link>
);
