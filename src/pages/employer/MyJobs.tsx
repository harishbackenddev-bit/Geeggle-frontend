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
    <div className="stack">
      <PageBanner title="My Jobs" subtitle="Manage all your job posts in one place." action={<Link to="/employer/post-job"><Button><Plus size={16} />Post a Job</Button></Link>} />
      <Card>
        <Tabs value={tab} onChange={(k) => { setTab(k); setPage(1); }} items={[{ key: "All", label: "All", count: t.All }, { key: "Active", label: "Active", count: t.Active }, { key: "Drafts", label: "Drafts", count: t.Draft }, { key: "Paused", label: "Paused", count: t.Paused }, { key: "Closed", label: "Closed", count: t.Closed }]} />
        <div className="searchbox"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs…" /></div>
        {loading && !data ? <PageLoader /> : !data?.data?.length ? <EmptyState title="No jobs found" action={<Link to="/employer/post-job"><Button>Post your first job</Button></Link>} /> : (
          <div className="table-wrap"><table className="table">
            <thead><tr><th>Job Title</th><th>Applications</th><th>Views</th><th>Posted On</th><th>Status</th><th /></tr></thead>
            <tbody>{data.data.map((j: any) => (
              <tr key={j._id}><td><Link to={`/jobs/${j._id}`} className="table__title">{j.title}</Link><div className="ui-muted-soft table__sub">{j.category}</div></td>
                <td><Link to={`/employer/applications?jobId=${j._id}`} className="table__strong">{j.applicationsCount}</Link>{j.newApplications > 0 && <span className="pill-new">{j.newApplications} new</span>}</td>
                <td>{j.views}</td><td>{formatDate(j.createdAt)}</td>
                <td><StatusDropdown value={j.status} options={["Draft", "Active", "Paused", "Closed"]} onChange={(st) => act(() => employerApi.setStatus(j._id, st), `Job ${st.toLowerCase()}`)} /></td>
                <td><div className="table__actions"><button type="button" onClick={() => nav(`/employer/post-job?edit=${j._id}`)} className="ui-icon-btn" aria-label="Edit"><Pencil size={16} /></button><button type="button" onClick={() => act(() => employerApi.duplicate(j._id), "Duplicated as draft")} className="ui-icon-btn" aria-label="Duplicate"><Copy size={16} /></button>
                  <ActionMenu actions={[{ label: "Delete", danger: true, icon: <Trash2 size={16} />, onClick: () => confirm("Delete this job and its applications?") && act(() => employerApi.deleteJob(j._id), "Job deleted") }]} /></div></td></tr>))}</tbody></table></div>
        )}
        <Pagination page={page} pages={data?.pagination?.pages || 1} onChange={setPage} />
      </Card>
    </div>
  );
};
export default MyJobs;
