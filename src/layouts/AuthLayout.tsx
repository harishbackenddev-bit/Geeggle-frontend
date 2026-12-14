import { Outlet } from "react-router-dom";
import { Logo } from "@/components/ui";

const AuthLayout = () => (
  <div className="auth-layout">
    <div className="auth-layout__box"><div className="auth-layout__logo"><Logo /></div><Outlet /></div>
  </div>
);
export default AuthLayout;
