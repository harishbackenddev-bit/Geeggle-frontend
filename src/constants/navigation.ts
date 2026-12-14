import {
  Bell, Bookmark, BookmarkCheck, Briefcase, CircleUserRound, HelpCircle, Home, Layers, MessageCircle, Send, Settings, UserRound, Users, FileText,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem { label: string; to: string; icon: LucideIcon; badgeKey?: string }

// export const PUBLIC_NAV = [
//   { label: "Find Jobs", to: "/jobs" },
//   { label: "Find Talent", to: "/talent" },
//   { label: "Post a Job", to: "/employer/post-job" },
//   { label: "How It Works", to: "/how-it-works" },
//   { label: "Pricing", to: "/pricing" },
// ];

export const PUBLIC_NAV = [
  { label: "Find Jobs", to: "/test" },
  { label: "Find Talent", to: "/test" },
  { label: "Post a Job", to: "/test" },
  { label: "How It Works", to: "/test" },
  { label: "Pricing", to: "/test" },
];

export const SEEKER_SIDEBAR: NavItem[] = [
  { label: "Dashboard", to: "/seeker/dashboard", icon: Home },
  { label: "My Profile", to: "/seeker/profile", icon: CircleUserRound },
  { label: "Saved Jobs", to: "/seeker/saved", icon: Bookmark },
  { label: "Saved Talent", to: "/seeker/saved?tab=talent", icon: BookmarkCheck },
  { label: "Applied Jobs", to: "/seeker/applications", icon: Send, badgeKey: "applied" },
  { label: "Job Alerts", to: "/seeker/alerts", icon: Bell },
  { label: "Messages", to: "/messages", icon: MessageCircle, badgeKey: "messages" },
  { label: "Help Center", to: "/help", icon: HelpCircle },
  { label: "Settings", to: "/settings", icon: Settings },
];

export const EMPLOYER_SIDEBAR: NavItem[] = [
  { label: "Dashboard", to: "/employer/dashboard", icon: Home },
  { label: "Post a Job", to: "/employer/post-job", icon: Briefcase },
  { label: "My Jobs", to: "/employer/jobs", icon: Layers },
  { label: "Applications", to: "/employer/applications", icon: FileText, badgeKey: "applications" },
  { label: "My Hires & Work", to: "/employer/hires", icon: Users },
  { label: "Find Talent", to: "/talent", icon: UserRound },
  { label: "Saved Talent", to: "/employer/saved", icon: Bookmark },
  { label: "Messages", to: "/messages", icon: MessageCircle, badgeKey: "messages" },
  { label: "Company Profile", to: "/employer/company", icon: CircleUserRound },
  { label: "Help Center", to: "/help", icon: HelpCircle },
  { label: "Settings", to: "/settings", icon: Settings },
];
