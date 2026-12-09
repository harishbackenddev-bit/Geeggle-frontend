import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FileText } from "lucide-react";
import toast from "react-hot-toast";
import { Avatar, Button, Card, EmptyState, PageLoader, SkillTags, StatusBadge, Tabs, Select } from "@/components/ui";
import { PageBanner } from "@/components/common";
import { MessageButton } from "@/components/cards";
import { useFetch } from "@/hooks/useFetch";
import { employerApi } from "@/services";
import { errMsg } from "@/lib/api";
import { timeAgo } from "@/lib/utils";

const STATUSES = ["Applied", "In Review", "Shortlisted", "Interview", "Offered", "Hired", "Rejected"];

const EmployerApplications = () => {
  const [sp] = useSearchParams();
  const [tab, setTab] = useState("All");
  const { data, loading, reload } = useFetch<any>(() => employerApi.applications({ status: tab, jobId: sp.get("jobId") || undefined }), [tab, sp.get("jobId")]);
  const change = async (id: string, status: string) => { try { await employerApi.setApplicationStatus(id, status); toast.success(`Marked ${status}`); reload(); } catch (e) { toast.error(errMsg(e)); } };
  return (
    <div className="space-y-5">
      <PageBanner title="Applications" subtitle="Review candidates, shortlist and hire." icon={<FileText />} />
      <Card>
        <Tabs value={tab} onChange={setTab} items={["All", "Applied", "Shortlisted", "Interview", "Hired", "Rejected"].map((k) => ({ key: k, label: k }))} />
        {loading && !data ? <PageLoader /> : !data?.data?.length ? <div className="mt-4"><EmptyState title="No applications" text="Applications will show up here as candidates apply." /></div> : (
          <div className="divide-y divide-slate-100">{data.data.map((a: any) => (
            <div key={a._id} className="flex flex-wrap items-center gap-4 py-4">
              <Avatar src={a.applicant?.avatar} name={a.applicant?.fullName} size={52} />
              <div className="min-w-0 flex-1"><Link to={`/talent/${a.applicant?._id}`} className="font-extrabold hover:text-brand-700">{a.applicant?.fullName}</Link><div className="text-sm text-ink-soft">{a.applicant?.headline} · applied for <b>{a.job?.title}</b> {timeAgo(a.createdAt)}</div><div className="mt-1"><SkillTags skills={a.applicant?.skills} max={4} size="sm" /></div>{a.coverLetter && <p className="mt-2 line-clamp-2 text-sm text-ink-soft">“{a.coverLetter}”</p>}</div>
              <StatusBadge status={a.status} />
              <div className="w-40"><Select value={a.status} onChange={(e) => change(a._id, e.target.value)} options={STATUSES} /></div>
              <MessageButton userId={a.applicant?._id} jobId={a.job?._id} />
              <Link to={`/talent/${a.applicant?._id}`}><Button size="sm" variant="outline">View Profile</Button></Link>
            </div>))}</div>
        )}
      </Card>
    </div>
  );
};
export default EmployerApplications;
