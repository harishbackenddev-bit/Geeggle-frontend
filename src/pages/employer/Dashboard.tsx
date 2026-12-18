import { Link, useNavigate } from "react-router-dom";
import { Briefcase, CheckCircle2, FileText, Search, Star, Users, Settings2 } from "lucide-react";
import toast from "react-hot-toast";
import { ActionMenu, Avatar, Button, DonutWithLegend, NoData, PageLoader, StatusDropdown } from "@/components/ui";
import { Panel, QuickActionList, StatCard } from "@/components/common";
import { useFetch } from "@/hooks/useFetch";
import { useAuth } from "@/context/AuthContext";
import { employerApi } from "@/services";
import { timeAgo } from "@/lib/utils";

const EmployerDashboard = () => {
  const { user } = useAuth();
  const nav = useNavigate();
  const { data, loading, reload } = useFetch<any>(() => employerApi.dashboard(), []);
  if (loading && !data) return <PageLoader />;
  const d = data?.data;
  const slices = [{ label: "Hired", value: d?.hiringProgress?.hired || 0, color: "#16a34a" }, { label: "In Process", value: d?.hiringProgress?.inProcess || 0, color: "#0ea5e9" }, { label: "To Review", value: d?.hiringProgress?.toReview || 0, color: "#f59e0b" }];
  return (
    <div className="stack">
      <div className="welcome"><div className="welcome__circle" />
        <h1>Welcome back, {user?.fullName}! 👋</h1><p>Manage your jobs, review applications and hire great talent.</p>
        <Link to="/employer/post-job"><Button variant="lime">Post a Job</Button></Link></div>
      <div className="grid-4">
        <StatCard label="Active Jobs" value={d?.stats?.activeJobs ?? 0} icon={<Briefcase size={24} />} />
        <StatCard label="Total Applications" value={d?.stats?.totalApplications ?? 0} icon={<FileText size={24} />} tone="blue" />
        <StatCard label="Shortlisted" value={d?.stats?.shortlisted ?? 0} icon={<Star size={24} />} tone="purple" />
        <StatCard label="Hired" value={d?.stats?.hired ?? 0} icon={<CheckCircle2 size={24} />} tone="orange" />
      </div>
      <div className="split split--side">
        <div className="stack">
          <Panel title="My Jobs" link="/employer/jobs">
            <div className="divided">{d?.myJobs?.map((j: any) => (
              <div key={j._id} className="list-row list-row--compact"><div className="list-row__main"><Link to={`/jobs/${j._id}`} className="list-row__title">{j.title}</Link><div className="ui-muted-soft list-row__small">{j.applicationsCount} applications · posted {timeAgo(j.createdAt)}</div></div>
                <StatusDropdown value={j.status} options={["Active", "Paused", "Closed"]} onChange={async (s) => { await employerApi.setStatus(j._id, s); toast.success(`Job ${s.toLowerCase()}`); reload(); }} />
                <ActionMenu actions={[{ label: "Edit", onClick: () => nav(`/employer/post-job?edit=${j._id}`) }, { label: "Duplicate", onClick: async () => { await employerApi.duplicate(j._id); reload(); } }]} /></div>))}
              {!d?.myJobs?.length && <NoData text="You haven't posted any jobs yet." />}</div>
          </Panel>
          <Panel title="Recent Applications" link="/employer/applications">
            <div className="divided">{d?.recentApplications?.map((a: any) => (
              <div key={a._id} className="list-row list-row--compact"><Avatar src={a.applicant?.avatar} name={a.applicant?.fullName} size={44} /><div className="list-row__main"><b>{a.applicant?.fullName}</b><div className="ui-muted-soft list-row__small">{a.job?.title} · {timeAgo(a.createdAt)}</div></div><Link to={`/talent/${a.applicant?._id}`}><Button size="sm" variant="outline">View Profile</Button></Link></div>))}
              {!d?.recentApplications?.length && <NoData text="No applications yet." />}</div>
          </Panel>
        </div>
        <div className="stack">
          <Panel title="Messages" link="/messages"><div className="divided">{d?.messages?.map((m: any) => (
            <Link key={m._id} to={`/messages?c=${m._id}`} className="list-row list-row--compact"><Avatar src={m.with?.avatar} name={m.with?.fullName} size={38} /><div className="list-row__main"><b>{m.with?.fullName}</b><div className="ui-muted-soft list-row__small list-row__ellipsis">{m.lastMessage?.text}</div></div>{m.unread > 0 && <span className="count-dot">{m.unread}</span>}</Link>))}
            {!d?.messages?.length && <NoData text="No messages." />}</div></Panel>
          <Panel title="Hiring Progress"><DonutWithLegend slices={slices} label="Applicants" total={slices.reduce((n, s) => n + s.value, 0)} /></Panel>
          <Panel title="Quick Actions"><QuickActionList items={[{ label: "Post a New Job", to: "/employer/post-job", icon: <Briefcase size={16} /> }, { label: "Search Talent", to: "/talent", icon: <Search size={16} /> }, { label: "Manage Jobs", to: "/employer/jobs", icon: <Settings2 size={16} /> }, { label: "Company Profile", to: "/employer/company", icon: <Users size={16} /> }]} /></Panel>
        </div>
      </div>
    </div>
  );
};
export default EmployerDashboard;
