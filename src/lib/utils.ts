import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const assetUrl = (path?: string) => (!path ? "" : path.startsWith("http") ? path : `${API_URL}${path}`);

export const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");

export const formatDate = (d?: string | Date, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) =>
  d ? new Date(d).toLocaleDateString("en-US", opts) : "";

export const timeAgo = (d?: string | Date) => {
  if (!d) return "";
  const s = (Date.now() - new Date(d).getTime()) / 1000;
  if (s < 3600) return `${Math.max(1, Math.floor(s / 60))} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} hours ago`;
  const days = Math.floor(s / 86400);
  return days === 1 ? "1 day ago" : days < 30 ? `${days} days ago` : formatDate(d);
};

export const formatBudget = (j: { priceType?: string; budgetMin?: number; budgetMax?: number; currency?: string }) => {
  const sym = j.currency === "USD" || !j.currency ? "$" : `${j.currency} `;
  const { budgetMin: a = 0, budgetMax: b = 0 } = j;
  const range = a && b && a !== b ? `${sym}${a.toLocaleString()} – ${sym}${b.toLocaleString()}` : `${sym}${(b || a).toLocaleString()}`;
  const suffix = j.priceType === "Hourly" ? " / hour" : j.priceType === "Monthly" ? " / month" : "";
  return range + suffix;
};
