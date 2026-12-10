import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Copy, Pencil, Plus, Search, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { ActionMenu, Button, Card, EmptyState, PageLoader, Pagination, StatusDropdown, Tabs } from "@/components/ui";
import { PageBanner } from "@/components/common";
import { useFetch, useDebounce } from "@/hooks/useFetch";
import { employerApi } from "@/services";
import { formatDate } from "@/lib/utils";

const MyJobs = () => {
  const nav = useNavigate();
  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const s = useDebounce(search);
  const { data, loading, reload } = useFetch<any>(() => employerApi.jobs({ status: tab, search: s, page }), [tab, s, page]);
  const t = data?.tabs || {};
  const act = async (fn: () => Promise<any>, msg: string) => { try { await fn(); toast.success(msg); reload(); } catch { toast.error("Action failed"); } };
  return (
    <div className="space-y-5">
      <PageBanner title="My Jobs" subtitle="Manage all your job posts in one place." action={<Link to="/employer/post-job"><Button><Plus className="h-4 w-4" />Post a Job</Button></Link>} />
      <Card>
        <Tabs value={tab} onChange={(k) => { setTab(k); setPage(1); }} items={[{ key: "All", label: "All", count: t.All }, { key: "Active", label: "Active", count: t.Active }, { key: "Drafts", label: "Drafts", count: t.Draft }, { key: "Paused", label: "Paused", count: t.Paused }, { key: "Closed", label: "Closed", count: t.Closed }]} />
        <div className="my-4 flex items-center gap-2 rounded-xl border border-slate-200 px-3"><Search className="h-4 w-4 text-ink-mute" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs…" className="w-full bg-transparent py-2.5 text-sm outline-none" /></div>
        {loading && !data ? <PageLoader /> : !data?.data?.length ? <EmptyState title="No jobs found" action={<Link to="/employer/post-job"><Button>Post your first job</Button></Link>} /> : (
          <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-sm">
            <thead><tr className="border-b border-slate-100 text-left text-ink-soft"><th className="py-3 font-semibold">Job Title</th><th className="font-semibold">Applications</th><th className="font-semibold">Views</th><th className="font-semibold">Posted On</th><th className="font-semibold">Status</th><th /></tr></thead>
            <tbody className="divide-y divide-slate-50">{data.data.map((j: any) => (
              <tr key={j._id}><td className="py-4"><Link to={`/jobs/${j._id}`} className="font-bold hover:text-brand-700">{j.title}</Link><div className="text-xs text-ink-soft">{j.category}</div></td>
                <td><Link to={`/employer/applications?jobId=${j._id}`} className="font-bold">{j.applicationsCount}</Link>{j.newApplications > 0 && <span className="ml-2 rounded-full bg-brand-100 px-2 py-0.5 text-xs font-bold text-brand-700">{j.newApplications} new</span>}</td>
                <td>{j.views}</td><td>{formatDate(j.createdAt)}</td>
                <td><StatusDropdown value={j.status} options={["Draft", "Active", "Paused", "Closed"]} onChange={(st) => act(() => employerApi.setStatus(j._id, st), `Job ${st.toLowerCase()}`)} /></td>
                <td><div className="flex items-center justify-end gap-1"><button onClick={() => nav(`/employer/post-job?edit=${j._id}`)} className="rounded-full p-2 hover:bg-slate-100" aria-label="Edit"><Pencil className="h-4 w-4" /></button><button onClick={() => act(() => employerApi.duplicate(j._id), "Duplicated as draft")} className="rounded-full p-2 hover:bg-slate-100" aria-label="Duplicate"><Copy className="h-4 w-4" /></button>
                  <ActionMenu actions={[{ label: "Delete", danger: true, icon: <Trash2 className="h-4 w-4" />, onClick: () => confirm("Delete this job and its applications?") && act(() => employerApi.deleteJob(j._id), "Job deleted") }]} /></div></td></tr>))}</tbody></table></div>
        )}
        <Pagination page={page} pages={data?.pagination?.pages || 1} onChange={setPage} />
      </Card>
    </div>
  );
};
export default MyJobs;
