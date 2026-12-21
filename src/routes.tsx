import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "@/components/ProtectedRoute";
import { homePathFor, useAuth } from "@/context/AuthContext";
import WebsiteLayout from "@/layouts/WebsiteLayout";
import AuthLayout from "@/layouts/AuthLayout";
import DashboardLayout from "@/layouts/DashboardLayout";

import Home from "@/pages/website/Home";
import FindJobs from "@/pages/website/FindJobs";
import JobDetail from "@/pages/website/JobDetail";
import FindTalent from "@/pages/website/FindTalent";
import TalentProfile from "@/pages/website/TalentProfile";
import HowItWorks from "@/pages/website/HowItWorks";
import AboutUs from "@/pages/website/AboutUs";
import Contact from "@/pages/website/Contact";
import HelpCenter from "@/pages/website/HelpCenter";
import Pricing from "@/pages/website/Pricing";
import CookiePolicy from "@/pages/website/CookiePolicy";
import Terms from "@/pages/website/Terms";
import Privacy from "@/pages/website/Privacy";
import SafetyTrust from "@/pages/website/SafetyTrust";

import Login from "@/pages/auth/Login";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import ResetPassword from "@/pages/auth/ResetPassword";
import SocialCallback from "@/pages/auth/SocialCallback";
import Onboarding from "@/pages/auth/Onboarding";

import SeekerDashboard from "@/pages/seeker/Dashboard";
import MyProfile from "@/pages/seeker/MyProfile";
import SavedItems from "@/pages/seeker/SavedItems";
import SeekerApplications from "@/pages/seeker/Applications";
import JobAlerts from "@/pages/seeker/JobAlerts";

import EmployerDashboard from "@/pages/employer/Dashboard";
import PostJob from "@/pages/employer/PostJob";
import MyJobs from "@/pages/employer/MyJobs";
import EmployerApplications from "@/pages/employer/Applications";
import MyHires from "@/pages/employer/MyHires";
import CompanyProfile from "@/pages/employer/CompanyProfile";

import Messages from "@/pages/shared/Messages";
import Settings from "@/pages/shared/Settings";

const GuestOnly = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();
  return !loading && user ? <Navigate to={homePathFor(user)} replace /> : children;
};

const AppRoutes = () => (
  <Routes>
    <Route element={<AuthLayout />}>
      <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
      <Route path="/auth/callback/:provider" element={<SocialCallback />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
    </Route>

    <Route element={<ProtectedRoute allowIncomplete />}><Route path="/onboarding" element={<Onboarding />} /></Route>

    <Route element={<WebsiteLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/jobs" element={<FindJobs />} />
      <Route path="/jobs/:id" element={<JobDetail />} />
      <Route path="/talent" element={<FindTalent />} />
      <Route path="/talent/:id" element={<TalentProfile />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/help" element={<HelpCenter />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/cookies" element={<CookiePolicy />} />
      <Route path="/safety-trust" element={<SafetyTrust />} />
    </Route>

    <Route element={<ProtectedRoute />}>
      <Route element={<DashboardLayout />}>
        <Route path="/messages" element={<Messages />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Route>

    <Route element={<ProtectedRoute roles={["seeker"]} />}>
      <Route element={<DashboardLayout />}>
        <Route path="/seeker/dashboard" element={<SeekerDashboard />} />
        <Route path="/seeker/profile" element={<MyProfile />} />
        <Route path="/seeker/saved" element={<SavedItems />} />
        <Route path="/seeker/applications" element={<SeekerApplications />} />
        <Route path="/seeker/alerts" element={<JobAlerts />} />
      </Route>
    </Route>

    <Route element={<ProtectedRoute roles={["employer"]} />}>
      <Route element={<DashboardLayout />}>
        <Route path="/employer/dashboard" element={<EmployerDashboard />} />
        <Route path="/employer/post-job" element={<PostJob />} />
        <Route path="/employer/jobs" element={<MyJobs />} />
        <Route path="/employer/applications" element={<EmployerApplications />} />
        <Route path="/employer/hires" element={<MyHires />} />
        <Route path="/employer/saved" element={<Navigate to="/seeker/saved?tab=talent" replace />} />
        <Route path="/employer/company" element={<CompanyProfile />} />
      </Route>
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
export default AppRoutes;
