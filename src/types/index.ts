export type Role = "seeker" | "employer" | "admin";

export interface User {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: Role;
  avatar?: string;
  headline?: string;
  about?: string;
  location?: string;
  country?: string;
  timeZone?: string;
  skills?: string[];
  employmentTypes?: string[];
  totalExperienceYears?: number;
  experienceLevel?: string;
  hourlyRate?: number;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  twoFactorEnabled?: boolean;
  twoFactorMethod?: "email" | "sms" | "whatsapp";
  authProviders?: { provider: string; providerId: string; email?: string }[];
  onboardingCompleted?: boolean;
  plan?: "free" | "pro";
  workExperience?: any[];
  education?: any[];
  portfolio?: any[];
  certifications?: any[];
  notificationPrefs?: Record<string, boolean>;
  privacy?: Record<string, boolean>;
  rating?: number;
  reviewsCount?: number;
  projectsCount?: number;
  profileViews?: number;
  availability?: string;
  languages?: string[];
  category?: string;
  saved?: boolean;
}

export interface Company { _id: string; name: string; logo?: string; verified?: boolean; about?: string; website?: string; location?: string; industry?: string; size?: string }

export interface Job {
  _id: string;
  title: string;
  jobType: string;
  workMode: string;
  category: string;
  location: string;
  experienceLevel?: string;
  experienceYears?: number;
  priceType: "Fixed" | "Hourly" | "Monthly";
  currency?: string;
  budgetMin: number;
  budgetMax: number;
  description: string;
  responsibilities?: string[];
  requirements?: string[];
  skills: string[];
  status: "Draft" | "Active" | "Paused" | "Closed";
  views: number;
  applicationsCount: number;
  newApplications: number;
  publishedAt?: string;
  createdAt: string;
  company?: Company;
  saved?: boolean;
  applied?: boolean;
}

export type ApplicationStatus = "Applied" | "In Review" | "Shortlisted" | "Interview" | "Offered" | "Hired" | "Rejected" | "Closed";

export interface Application {
  _id: string;
  status: ApplicationStatus;
  displayStatus?: ApplicationStatus;
  createdAt: string;
  job: Job;
  applicant?: User;
}

export interface Pagination { page: number; limit: number; total: number; pages: number }
