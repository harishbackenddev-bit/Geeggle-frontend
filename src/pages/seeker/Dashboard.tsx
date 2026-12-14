import { Link } from "react-router-dom";
import { Bell, Bookmark, Briefcase, Eye, Search, Send, Upload, UserCog, Zap } from "lucide-react";
import { Button, NoData, PageLoader, PricePill } from "@/components/ui";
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
    <div className="stack">
      <div className="welcome">
        <div className="welcome__circle" />
        <h1>Welcome back, {user?.fullName.split(" ")[0]}! 👋</h1>
        <p>Here's what's happening with your job search today.</p>
        <Link to="/jobs"><Button variant="lime">Find Jobs</Button></Link>
      </div>
      <div className="grid-4">
        <StatCard label="Matched Jobs" value={d?.stats.matchedJobs ?? 0} icon={<Briefcase size={24} />} />
        <StatCard label="Applied" value={d?.stats.applied ?? 0} icon={<Send size={24} />} tone="blue" />
        <StatCard label="Saved" value={d?.stats.saved ?? 0} icon={<Bookmark size={24} />} tone="purple" />
        <StatCard label="Profile Views" value={d?.stats.profileViews ?? 0} icon={<Eye size={24} />} tone="orange" />
      </div>
      <div className="split split--side">
        <div className="stack">
          <Panel title="Recommended Jobs" link="/jobs">
            <div className="divided">
              {d?.recommended?.map((j: any) => <JobRow key={j._id} job={j} action={<div className="row-actions"><PricePill>{formatBudget(j)}</PricePill><Link to={`/jobs/${j._id}`}><Button size="sm">Apply Now</Button></Link><SaveButton kind="job" id={j._id} saved={j.saved} /></div>} />)}
              {!d?.recommended?.length && <NoData text="No recommended jobs yet. Add skills to your profile to get matched jobs." />}
            </div>
          </Panel>
          <Panel title="Recent Activity">
            <ul className="activity">
              {d?.recentActivity?.map((n: any) => <li key={n._id}><span className="activity__icon"><Zap size={16} /></span><span className="activity__text">{n.title}</span><span className="ui-muted">{timeAgo(n.createdAt)}</span></li>)}
            </ul>
            {!d?.recentActivity?.length && <NoData text="No recent activity" />}
          </Panel>
        </div>
        <div className="stack">
          <CompletenessCard percent={c.percent} steps={[
            { label: "Basic Information", done: c.steps.basic }, { label: "Skills & Experience", done: c.steps.skills && c.steps.experience },
            { label: "Work Preferences", done: c.steps.basic }, { label: "Portfolio", done: c.steps.portfolio, optional: true }]} />
          <Link to="/seeker/profile"><Button full variant="outline">Complete Profile</Button></Link>
          <Panel title="Quick Actions"><QuickActionList items={[
            { label: "Find Jobs", to: "/jobs", icon: <Search size={16} /> }, { label: "Update Profile", to: "/seeker/profile", icon: <UserCog size={16} /> },
            { label: "Set Job Alerts", to: "/seeker/alerts", icon: <Bell size={16} /> }, { label: "Upload Portfolio", to: "/seeker/profile?tab=portfolio", icon: <Upload size={16} /> }]} /></Panel>
        </div>
      </div>
    </div>
  );
};
export default SeekerDashboard;
