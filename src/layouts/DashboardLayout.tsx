import { NavLink, Outlet, useLocation } from "react-router-dom";
import { BadgeCheck } from "lucide-react";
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
    <div className="min-h-screen bg-slate-50/60">
      <Navbar />
      <div className="page-container grid gap-5 py-5 lg:grid-cols-[250px_1fr]">
        <aside className="card h-fit p-4 lg:sticky lg:top-20">
          <div className="mb-4 flex items-center gap-3 px-1">
            <span className="relative"><Avatar src={user?.avatar} name={user?.fullName} size={52} /><BadgeCheck className="absolute -bottom-1 -right-1 h-5 w-5 fill-brand-600 text-white" /></span>
            <div className="min-w-0"><div className="truncate font-extrabold">{user?.fullName}</div><div className="text-sm text-ink-soft">{isEmployer ? "Employer Account" : "Job Seeker"}</div></div>
          </div>
          <nav className="flex gap-1 overflow-x-auto lg:flex-col">
            {items.map((it) => {
              const [path, query] = it.to.split("?");
              const active = loc.pathname === path && (!query || loc.search.includes(query)) && !(path === "/seeker/saved" && !query && loc.search.includes("tab=talent"));
              const badge = it.badgeKey ? badges[it.badgeKey] : 0;
              return (
                <NavLink key={it.label} to={it.to} className={cn("flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold transition", active ? "bg-brand-50 text-brand-700" : "text-ink hover:bg-slate-50")}>
                  <it.icon className="h-5 w-5" /><span className="flex-1">{it.label}</span>
                  {badge > 0 && <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-600 px-1.5 text-xs font-bold text-white">{badge}</span>}
                </NavLink>
              );
            })}
          </nav>
          <div className="hidden lg:block">{user?.plan !== "pro" && <UpgradeCard icon={isEmployer ? "crown" : "rocket"} text={isEmployer ? "Hire faster, get more visibility and priority support." : undefined} />}</div>
        </aside>
        <main className="min-w-0"><Outlet context={{ dashboard: data?.data }} /></main>
      </div>
    </div>
  );
};
export default DashboardLayout;
