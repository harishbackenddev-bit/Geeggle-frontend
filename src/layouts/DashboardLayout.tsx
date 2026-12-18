import { NavLink, Outlet, useLocation } from "react-router-dom";
import { BadgeCheck } from "lucide-react";
import AccountBanners from "@/components/AccountBanners";
import Navbar from "@/components/Header/Navbar";
import { Avatar } from "@/components/ui";
import { UpgradeCard } from "@/components/common";
import { EMPLOYER_SIDEBAR, SEEKER_SIDEBAR } from "@/constants/navigation";
import { useAuth } from "@/context/AuthContext";
import { useFetch } from "@/hooks/useFetch";
import { employerApi, jobsApi } from "@/services";
import { cn } from "@/lib/utils";

/** Shared shell: top navbar + left sidebar (profile card, nav with badges, upgrade card) + page outlet.
 *  Same pattern as RU-MAX layouts/user + layouts/admin, driven by constants/navigation.ts */
const DashboardLayout = () => {
  const { user } = useAuth();
  const loc = useLocation();
  const isEmployer = user?.role === "employer";
  const items = isEmployer ? EMPLOYER_SIDEBAR : SEEKER_SIDEBAR;
  const { data } = useFetch<any>(() => (isEmployer ? employerApi.dashboard() : jobsApi.seekerDashboard()), [isEmployer, loc.pathname === "/messages"]);
  const badges = data?.data?.sidebarBadges || {};

  return (
    <div className="dash">
      <Navbar />
      <div className="container dash__grid">
        <aside className="ui-card dash__side">
          <div className="dash__profile">
            <span className="dash__avatar"><Avatar src={user?.avatar} name={user?.fullName} size={52} /><BadgeCheck size={20} className="dash__check" /></span>
            <div className="dash__who"><div className="dash__name">{user?.fullName}</div><div className="ui-muted-soft">{isEmployer ? "Employer Account" : "Job Seeker"}</div></div>
          </div>
          <nav className="dash__nav">
            {items.map((it) => {
              const [path, query] = it.to.split("?");
              const active = loc.pathname === path && (!query || loc.search.includes(query)) && !(path === "/seeker/saved" && !query && loc.search.includes("tab=talent"));
              const badge = it.badgeKey ? badges[it.badgeKey] : 0;
              return (
                <NavLink key={it.label} to={it.to} className={cn("dash__link", active && "is-active")}>
                  <it.icon size={20} /><span className="dash__link-label">{it.label}</span>
                  {badge > 0 && <span className="dash__badge">{badge}</span>}
                </NavLink>
              );
            })}
          </nav>
          <div className="dash__upgrade">{user?.plan !== "pro" && <UpgradeCard icon={isEmployer ? "crown" : "rocket"} text={isEmployer ? "Hire faster, get more visibility and priority support." : undefined} />}</div>
        </aside>
        <main className="dash__main"><AccountBanners /><Outlet context={{ dashboard: data?.data }} /></main>
      </div>
    </div>
  );
};
export default DashboardLayout;
