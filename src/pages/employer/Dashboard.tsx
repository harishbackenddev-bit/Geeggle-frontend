import { Link, useNavigate } from "react-router-dom";
import { Briefcase, CheckCircle2, FileText, Search, Star, Users, Settings2 } from "lucide-react";
import toast from "react-hot-toast";
import { ActionMenu, Avatar, Button, DonutWithLegend, PageLoader, StatusDropdown } from "@/components/ui";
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
  const slices = [{ label: "Hired", value: d?.hiringProgress.hired || 0, color: "#16a34a" }, { label: "In Process", value: d?.hiringProgress.inProcess || 0, color: "#0ea5e9" }, { label: "To Review", value: d?.hiringProgress.toReview || 0, color: "#f59e0b" }];
  return (
    <div className="space-y-5">
      <div className="gradient-green relative overflow-hidden rounded-xl2 p-7 text-white"><div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-white/10" />
        <h1 className="text-3xl font-extrabold">Welcome back, {user?.fullName}! 👋</h1><p className="mt-1 text-brand-100">Manage your jobs, review applications and hire great talent.</p>
        <Link to="/employer/post-job"><Button variant="lime" className="mt-4">Post a Job</Button></Link></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Jobs" value={d?.stats.activeJobs ?? 0} icon={<Briefcase className="h-6 w-6" />} />
        <StatCard label="Total Applications" value={d?.stats.totalApplications ?? 0} icon={<FileText className="h-6 w-6" />} tone="blue" />
        <StatCard label="Shortlisted" value={d?.stats.shortlisted ?? 0} icon={<Star className="h-6 w-6" />} tone="purple" />
        <StatCard label="Hired" value={d?.stats.hired ?? 0} icon={<CheckCircle2 className="h-6 w-6" />} tone="orange" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <Panel title="My Jobs" link="/employer/jobs">
            <div className="divide-y divide-slate-100">{d?.myJobs.map((j: any) => (
              <div key={j._id} className="flex items-center gap-4 py-3"><div className="min-w-0 flex-1"><Link to={`/jobs/${j._id}`} className="font-bold hover:text-brand-700">{j.title}</Link><div className="text-xs text-ink-soft">{j.applicationsCount} applications · posted {timeAgo(j.createdAt)}</div></div>
                <StatusDropdown value={j.status} options={["Active", "Paused", "Closed"]} onChange={async (s) => { await employerApi.setStatus(j._id, s); toast.success(`Job ${s.toLowerCase()}`); reload(); }} />
                <ActionMenu actions={[{ label: "Edit", onClick: () => nav(`/employer/post-job?edit=${j._id}`) }, { label: "Duplicate", onClick: async () => { await employerApi.duplicate(j._id); reload(); } }]} /></div>))}
              {!d?.myJobs.length && <p className="py-6 text-center text-sm text-ink-soft">You haven't posted any jobs yet.</p>}</div>
          </Panel>
          <Panel title="Recent Applications" link="/employer/applications">
            <div className="divide-y divide-slate-100">{d?.recentApplications.map((a: any) => (
              <div key={a._id} className="flex items-center gap-3 py-3"><Avatar src={a.applicant?.avatar} name={a.applicant?.fullName} size={44} /><div className="min-w-0 flex-1"><b>{a.applicant?.fullName}</b><div className="text-xs text-ink-soft">{a.job?.title} · {timeAgo(a.createdAt)}</div></div><Link to={`/talent/${a.applicant?._id}`}><Button size="sm" variant="outline">View Profile</Button></Link></div>))}
              {!d?.recentApplications.length && <p className="py-6 text-center text-sm text-ink-soft">No applications yet.</p>}</div>
          </Panel>
        </div>
        <div className="space-y-5">
          <Panel title="Messages" link="/messages"><div className="divide-y divide-slate-100">{d?.messages.map((m: any) => (
            <Link key={m._id} to={`/messages?c=${m._id}`} className="flex items-center gap-3 py-2.5"><Avatar src={m.with?.avatar} name={m.with?.fullName} size={38} /><div className="min-w-0 flex-1"><b className="text-sm">{m.with?.fullName}</b><div className="truncate text-xs text-ink-soft">{m.lastMessage?.text}</div></div>{m.unread > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">{m.unread}</span>}</Link>))}
            {!d?.messages.length && <p className="py-4 text-center text-sm text-ink-soft">No messages.</p>}</div></Panel>
          <Panel title="Hiring Progress"><DonutWithLegend slices={slices} label="Applicants" total={slices.reduce((n, s) => n + s.value, 0)} /></Panel>
          <Panel title="Quick Actions"><QuickActionList items={[{ label: "Post a New Job", to: "/employer/post-job", icon: <Briefcase className="h-4 w-4" /> }, { label: "Search Talent", to: "/talent", icon: <Search className="h-4 w-4" /> }, { label: "Manage Jobs", to: "/employer/jobs", icon: <Settings2 className="h-4 w-4" /> }, { label: "Team Members", to: "/employer/company", icon: <Users className="h-4 w-4" /> }]} /></Panel>
        </div>
      </div>
    </div>
  );
};
export default EmployerDashboard;
