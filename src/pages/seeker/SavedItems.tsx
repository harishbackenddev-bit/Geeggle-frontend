import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BookmarkCheck, ExternalLink, MapPin, Search, Clock, Wallet, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { ActionMenu, Avatar, Button, Card, CompanyLogo, EmptyState, PageLoader, Rating, Tabs } from "@/components/ui";
import { PageBanner } from "@/components/common";
import { MessageButton } from "@/components/cards";
import { useFetch, useDebounce } from "@/hooks/useFetch";
import { savedApi } from "@/services";
import { formatBudget, formatDate } from "@/lib/utils";

const SavedItems = () => {
  const [sp, setSp] = useSearchParams();
  const tab = sp.get("tab") === "talent" ? "talent" : "job";
  const [search, setSearch] = useState("");
  const s = useDebounce(search);
  const { data, loading, reload } = useFetch<any>(() => savedApi.list(tab, s), [tab, s]);
  const counts = data?.counts || { jobs: 0, talent: 0 };
  const remove = async (kind: "job" | "talent", id: string) => { await savedApi.toggle(kind, id); toast.success("Removed"); reload(); };
  return (
    <div className="space-y-5">
      <PageBanner title="Saved Items" subtitle="Quick access to the jobs and talent you've saved." icon={<BookmarkCheck />} />
      <Card>
        <Tabs value={tab} onChange={(k) => setSp(k === "talent" ? { tab: "talent" } : {})} items={[{ key: "job", label: "Saved Jobs", count: counts.jobs }, { key: "talent", label: "Saved Talent", count: counts.talent }]} />
        <div className="my-4 flex items-center gap-2 rounded-xl border border-slate-200 px-3"><Search className="h-4 w-4 text-ink-mute" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search saved ${tab === "job" ? "jobs" : "talent"}…`} className="w-full bg-transparent py-2.5 text-sm outline-none" /></div>
        {loading && !data ? <PageLoader /> : !data?.data?.length ? <EmptyState title={`No saved ${tab === "job" ? "jobs" : "talent"}`} text="Tap the bookmark icon on any listing to save it here." /> : (
          <div className="divide-y divide-slate-100">
            {data.data.map((r: any) => tab === "job" ? (
              <div key={r._id} className="flex flex-wrap items-center gap-4 py-4">
                <CompanyLogo name={r.job.company?.name} logo={r.job.company?.logo} size={48} />
                <div className="min-w-0 flex-1"><Link to={`/jobs/${r.job._id}`} className="font-extrabold hover:text-brand-700">{r.job.title}</Link>
                  <div className="mt-1 flex flex-wrap gap-4 text-sm text-ink-soft"><span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{r.job.workMode}</span><span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{r.job.jobType}</span><span className="inline-flex items-center gap-1"><Wallet className="h-3.5 w-3.5" />{formatBudget(r.job)}</span></div></div>
                <div className="text-sm text-ink-soft">Saved on<br /><b className="text-ink">{formatDate(r.createdAt)}</b></div>
                <Link to={`/jobs/${r.job._id}`}><Button variant="outline" size="sm">View Job <ExternalLink className="h-3.5 w-3.5" /></Button></Link>
                <ActionMenu actions={[{ label: "Remove", danger: true, icon: <Trash2 className="h-4 w-4" />, onClick: () => remove("job", r.job._id) }]} />
              </div>
            ) : (
              <div key={r._id} className="flex flex-wrap items-center gap-4 py-4">
                <Avatar src={r.talent.avatar} name={r.talent.fullName} size={52} />
                <div className="min-w-0 flex-1"><Link to={`/talent/${r.talent._id}`} className="font-extrabold hover:text-brand-700">{r.talent.fullName}</Link><div className="text-sm text-ink-soft">{r.talent.headline}</div>{!!r.talent.reviewsCount && <Rating value={r.talent.rating} count={r.talent.reviewsCount} />}</div>
                <b>{r.talent.hourlyRate ? `$${r.talent.hourlyRate}/hr` : ""}</b>
                <MessageButton userId={r.talent._id} />
                <Link to={`/talent/${r.talent._id}`}><Button variant="outline" size="sm">View Profile</Button></Link>
                <ActionMenu actions={[{ label: "Remove", danger: true, icon: <Trash2 className="h-4 w-4" />, onClick: () => remove("talent", r.talent._id) }]} />
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
export default SavedItems;
