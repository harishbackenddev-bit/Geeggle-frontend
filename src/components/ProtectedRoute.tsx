import { Navigate, Outlet, useLocation } from "react-router-dom";
import { homePathFor, useAuth } from "@/context/AuthContext";
import { PageLoader } from "@/components/ui";
import type { Role } from "@/types";

/** <Route element={<ProtectedRoute roles={["employer"]} />}> … </Route> */
const ProtectedRoute = ({ roles, allowIncomplete }: { roles?: Role[]; allowIncomplete?: boolean }) => {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  if (!allowIncomplete && !user.onboardingCompleted) return <Navigate to="/onboarding" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to={homePathFor(user)} replace />;
  return <Outlet />;
};
export default ProtectedRoute;
