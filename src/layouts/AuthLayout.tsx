import { Outlet } from "react-router-dom";
import { Logo } from "@/components/ui";

const AuthLayout = () => (
  <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-brand-100 px-4 py-10">
    <div className="w-full max-w-md"><div className="mb-6 flex justify-center"><Logo /></div><Outlet /></div>
  </div>
);
export default AuthLayout;
