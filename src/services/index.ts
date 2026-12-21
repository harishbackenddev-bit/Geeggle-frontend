import api from "@/lib/api";

const qs = (o: Record<string, any>) => {
  const p = new URLSearchParams();
  Object.entries(o).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length)) return;
    p.set(k, Array.isArray(v) ? v.join(",") : String(v));
  });
  return p.toString();
};

export const authApi = {
  register: (b: any) => api.post("/auth/register", b),
  login: (b: any) => api.post("/auth/login", b),
  login2fa: (b: any) => api.post("/auth/login/2fa", b),
  sendOtp: (b: any) => api.post("/auth/otp/send", b),
  verifyOtp: (b: any) => api.post("/auth/otp/verify", b),
  forgot: (email: string) => api.post("/auth/forgot-password", { email }),
  reset: (token: string, password: string) => api.post("/auth/reset-password", { token, password }),
  me: () => api.get("/auth/me"),
  logout: () => api.post("/auth/logout"),
  social: (provider: string, b: any) => api.post(`/auth/social/${provider}`, b),
  socialComplete: (b: any) => api.post("/auth/social/complete", b),
};

export const userApi = {
  updateProfile: (b: any) => api.patch("/user/profile", b),
  onboarding: (b: any) => api.post("/user/onboarding", b),
  uploadAvatar: (f: File) => { const d = new FormData(); d.append("avatar", f); return api.post("/user/avatar", d); },
  upload: (f: File) => { const d = new FormData(); d.append("file", f); return api.post("/user/upload", d); },
  settings: (b: any) => api.patch("/user/settings", b),
  changePassword: (b: any) => api.post("/user/change-password", b),
  twoFactor: (enabled: boolean, method: "email" | "sms" | "whatsapp" = "email") => api.post("/user/two-factor", { enabled, method }),
  sendEmailVerification: () => api.post("/user/verify/email/send"),
  confirmEmailVerification: (code: string) => api.post("/user/verify/email/confirm", { code }),
  sendPhoneVerification: (phone: string, method: "sms" | "whatsapp") => api.post("/user/verify/phone/send", { phone, method }),
  confirmPhoneVerification: (phone: string, code: string) => api.post("/user/verify/phone/confirm", { phone, code }),
  unlinkProvider: (p: string) => api.delete(`/user/providers/${p}`),
  registerDevice: (token: string) => api.post("/user/devices", { token, platform: "web" }),
  unregisterDevice: (token?: string) => api.delete("/user/devices", { data: { token } }),
  testPush: () => api.post("/user/devices/test"),
  readNotification: (id: string) => api.post(`/user/notifications/${id}/read`),
  deleteNotification: (id: string) => api.delete(`/user/notifications/${id}`),
  clearNotifications: () => api.delete("/user/notifications"),
  sessions: () => api.get("/user/sessions"),
  revokeSession: (id: string) => api.delete(`/user/sessions/${id}`),
  deleteAccount: (password: string) => api.delete("/user/account", { data: { password } }),
  company: () => api.get("/user/company"),
  updateCompany: (b: any) => api.patch("/user/company", b),
  notifications: () => api.get("/user/notifications"),
  readNotifications: () => api.post("/user/notifications/read"),
  talentProfile: (id: string) => api.get(`/user/talent/${id}`),
    uploadPortfolioImage: (f: File) => { const d = new FormData(); d.append("image", f); return api.post("/user/portfolio-image", d); },
};

export const jobsApi = {
  list: (q: Record<string, any>) => api.get(`/jobs?${qs(q)}`),
  home: () => api.get("/jobs/home"),
  get: (id: string) => api.get(`/jobs/${id}`),
  apply: (id: string, b: any) => api.post(`/jobs/${id}/apply`, b),
  seekerDashboard: () => api.get("/seeker/dashboard"),
  myApplications: (q: Record<string, any>) => api.get(`/applications/mine?${qs(q)}`),
  alerts: () => api.get("/alerts"),
  createAlert: (b: any) => api.post("/alerts", b),
  updateAlert: (id: string, b: any) => api.patch(`/alerts/${id}`, b),
  deleteAlert: (id: string) => api.delete(`/alerts/${id}`),
};

export const employerApi = {
  dashboard: () => api.get("/employer/dashboard"),
  jobs: (q: Record<string, any>) => api.get(`/employer/jobs?${qs(q)}`),
  createJob: (b: any) => api.post("/employer/jobs", b),
  updateJob: (id: string, b: any) => api.patch(`/employer/jobs/${id}`, b),
  setStatus: (id: string, status: string) => api.patch(`/employer/jobs/${id}/status`, { status }),
  duplicate: (id: string) => api.post(`/employer/jobs/${id}/duplicate`),
  deleteJob: (id: string) => api.delete(`/employer/jobs/${id}`),
  applications: (q: Record<string, any>) => api.get(`/employer/applications?${qs(q)}`),
  setApplicationStatus: (id: string, status: string) => api.patch(`/employer/applications/${id}/status`, { status }),
  hires: (q: Record<string, any>) => api.get(`/employer/hires?${qs(q)}`),
  updateHire: (id: string, b: any) => api.patch(`/employer/hires/${id}`, b),
  createReview: (b: { hireId: string; rating: number; comment?: string }) => api.post("/reviews", b),
  updateReview: (id: string, b: { rating: number; comment?: string }) => api.patch(`/reviews/${id}`, b),
  deleteReview: (id: string) => api.delete(`/reviews/${id}`),
};

export const talentApi = {
  search: (q: Record<string, any>) => api.get(`/talent?${qs(q)}`),
  featured: () => api.get("/talent/featured"),
};

export const savedApi = {
  toggle: (kind: "job" | "talent", id: string) => api.post("/saved/toggle", { kind, id }),
  list: (kind: "job" | "talent", search?: string) => api.get(`/saved?${qs({ kind, search })}`),
};

export const chatApi = {
  conversations: (q: Record<string, any>) => api.get(`/conversations?${qs(q)}`),
  start: (b: any) => api.post("/conversations", b),
  messages: (id: string) => api.get(`/conversations/${id}/messages`),
  send: (id: string, text: string, files: File[] = []) => {
    const fd = new FormData();
    fd.append("text", text);
    files.forEach((f) => fd.append("files", f));
    return api.post(`/conversations/${id}/messages`, fd);
  },
  archive: (id: string, archived: boolean) => api.patch(`/conversations/${id}/archive`, { archived }),
};

export const websiteApi = {
  categories: () => api.get("/website/categories"),
  stats: () => api.get("/website/stats"),
  locations: () => api.get("/website/locations"),
  faqs: (q: Record<string, any>) => api.get(`/website/faqs?${qs(q)}`),
  contact: (b: any) => api.post("/website/contact", b),
  config: () => api.get("/website/config"),
};
