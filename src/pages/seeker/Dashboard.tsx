import { Link } from "react-router-dom";
import { Bell, Bookmark, Briefcase, Eye, Search, Send, Upload, UserCog, Zap } from "lucide-react";
import { Button, PageLoader, PricePill } from "@/components/ui";
import { CompletenessCard, Panel, QuickActionList, StatCard } from "@/components/common";
import { JobRow, SaveButton } from "@/components/cards";
import { useFetch } from "@/hooks/useFetch";
import { useAuth } from "@/context/AuthContext";
import { jobsApi } from "@/services";
import { formatBudget, timeAgo } from "@/lib/utils";

const SeekerDashboard = () => {
  const { user } = useAuth();
  const { data, loading } = useFetch<any>(() => jobsApi.seekerDashboard(), []);
  if (loading && !data) return <PageLoader />;
  const d = data?.data;
  const c = d?.completeness || { percent: 0, steps: {} };
  return (
    <div className="space-y-5">
      <div className="gradient-green relative overflow-hidden rounded-xl2 p-7 text-white">
        <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-white/10" />
        <h1 className="text-3xl font-extrabold">Welcome back, {user?.fullName.split(" ")[0]}! 👋</h1>
        <p className="mt-1 text-brand-100">Here's what's happening with your job search today.</p>
        <Link to="/jobs"><Button variant="lime" className="mt-4">Find Jobs</Button></Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Matched Jobs" value={d?.stats.matchedJobs ?? 0} icon={<Briefcase className="h-6 w-6" />} />
        <StatCard label="Applied" value={d?.stats.applied ?? 0} icon={<Send className="h-6 w-6" />} tone="blue" />
        <StatCard label="Saved" value={d?.stats.saved ?? 0} icon={<Bookmark className="h-6 w-6" />} tone="purple" />
        <StatCard label="Profile Views" value={d?.stats.profileViews ?? 0} icon={<Eye className="h-6 w-6" />} tone="orange" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <Panel title="Recommended Jobs" link="/jobs">
            <div className="divide-y divide-slate-100">
              {d?.recommended?.map((j: any) => <JobRow key={j._id} job={j} action={<><PricePill>{formatBudget(j)}</PricePill><Link to={`/jobs/${j._id}`}><Button size="sm">Apply Now</Button></Link><SaveButton kind="job" id={j._id} saved={j.saved} /></>} />)}
              {!d?.recommended?.length && <p className="py-6 text-center text-sm text-ink-soft">Add skills to your profile to get matched jobs.</p>}
            </div>
          </Panel>
          <Panel title="Recent Activity">
            <ul className="space-y-3">
              {d?.recentActivity?.map((n: any) => <li key={n._id} className="flex items-center gap-3 text-sm"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600"><Zap className="h-4 w-4" /></span><span className="flex-1">{n.title}</span><span className="text-xs text-ink-mute">{timeAgo(n.createdAt)}</span></li>)}
              {!d?.recentActivity?.length && <p className="py-4 text-center text-sm text-ink-soft">No activity yet.</p>}
            </ul>
          </Panel>
        </div>
        <div className="space-y-5">
          <CompletenessCard percent={c.percent} steps={[
            { label: "Basic Information", done: c.steps.basic }, { label: "Skills & Experience", done: c.steps.skills && c.steps.experience },
            { label: "Work Preferences", done: c.steps.basic }, { label: "Portfolio", done: c.steps.portfolio, optional: true }]} />
          <Link to="/seeker/profile"><Button full variant="outline">Complete Profile</Button></Link>
          <Panel title="Quick Actions"><QuickActionList items={[
            { label: "Find Jobs", to: "/jobs", icon: <Search className="h-4 w-4" /> }, { label: "Update Profile", to: "/seeker/profile", icon: <UserCog className="h-4 w-4" /> },
            { label: "Set Job Alerts", to: "/seeker/alerts", icon: <Bell className="h-4 w-4" /> }, { label: "Upload Portfolio", to: "/seeker/profile?tab=portfolio", icon: <Upload className="h-4 w-4" /> }]} /></Panel>
        </div>
      </div>
    </div>
  );
};
export default SeekerDashboard;
