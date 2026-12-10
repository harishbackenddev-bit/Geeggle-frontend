import {
  Briefcase, Code2, GraduationCap, Heart, LayoutGrid, Megaphone, Palette, PenLine, Wrench, Camera, Headphones,
} from "lucide-react";

export const CATEGORIES = [
  { name: "IT & Development", icon: Code2, tint: "bg-blue-50 text-blue-600" },
  { name: "Design & Creative", icon: Palette, tint: "bg-orange-50 text-orange-500" },
  { name: "Home & Repairs", icon: Wrench, tint: "bg-sky-50 text-sky-600" },
  { name: "Marketing & Sales", icon: Megaphone, tint: "bg-rose-50 text-rose-500" },
  { name: "Writing & Translation", icon: PenLine, tint: "bg-emerald-50 text-emerald-600" },
  { name: "Education & Training", icon: GraduationCap, tint: "bg-teal-50 text-teal-600" },
  { name: "Events & Photography", icon: Camera, tint: "bg-pink-50 text-pink-500" },
  { name: "Health & Wellness", icon: Heart, tint: "bg-green-50 text-green-600" },
  { name: "Customer Support", icon: Headphones, tint: "bg-violet-50 text-violet-600" },
] as const;

export const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Freelance", "Gig"];
export const WORK_MODES = ["Remote", "On-site", "Hybrid"];
export const EXPERIENCE_LEVELS = ["Entry Level", "Mid Level", "Senior Level"];
export const PRICE_TYPES = ["Fixed", "Hourly", "Monthly"];
export const TALENT_TYPES = ["Freelance", "Part-time", "Full-time", "Contract"];
export const CURRENCIES = ["USD", "EUR", "GBP", "INR"];
export const TIME_ZONES = ["(GMT+05:30) India Standard Time", "(GMT+00:00) UTC", "(GMT-05:00) Eastern Time", "(GMT-08:00) Pacific Time", "(GMT+01:00) Central European Time", "(GMT+04:00) Gulf Standard Time"];

export const APPLICATION_STEPS = ["Applied", "In Review", "Interview", "Offered"] as const;

export const MoreIcon = LayoutGrid;
export const BriefcaseIcon = Briefcase;
