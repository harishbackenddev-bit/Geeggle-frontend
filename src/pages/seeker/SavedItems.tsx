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
    <div className="stack">
      <PageBanner title="Saved Items" subtitle="Quick access to the jobs and talent you've saved." icon={<BookmarkCheck />} />
      <Card>
        <Tabs value={tab} onChange={(k) => setSp(k === "talent" ? { tab: "talent" } : {})} items={[{ key: "job", label: "Saved Jobs", count: counts.jobs }, { key: "talent", label: "Saved Talent", count: counts.talent }]} />
        <div className="searchbox"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search saved ${tab === "job" ? "jobs" : "talent"}…`} /></div>
        {loading && !data ? <PageLoader /> : !data?.data?.length ? <EmptyState title={`No saved ${tab === "job" ? "jobs" : "talent"}`} text="Tap the bookmark icon on any listing to save it here." /> : (
          <div className="divided">
            {data.data.map((r: any) => tab === "job" ? (
              <div key={r._id} className="list-row">
                <CompanyLogo name={r.job.company?.name} logo={r.job.company?.logo} size={48} />
                <div className="list-row__main"><Link to={`/jobs/${r.job._id}`} className="list-row__title">{r.job.title}</Link>
                  <div className="meta-row"><span><MapPin size={14} />{r.job.workMode}</span><span><Clock size={14} />{r.job.jobType}</span><span><Wallet size={14} />{formatBudget(r.job)}</span></div></div>
                <div className="ui-muted-soft list-row__date">Saved on<br /><b>{formatDate(r.createdAt)}</b></div>
                <Link to={`/jobs/${r.job._id}`}><Button variant="outline" size="sm">View Job <ExternalLink size={14} /></Button></Link>
                <ActionMenu actions={[{ label: "Remove", danger: true, icon: <Trash2 size={16} />, onClick: () => remove("job", r.job._id) }]} />
              </div>
            ) : (
              <div key={r._id} className="list-row">
                <Avatar src={r.talent.avatar} name={r.talent.fullName} size={52} />
                <div className="list-row__main"><Link to={`/talent/${r.talent._id}`} className="list-row__title">{r.talent.fullName}</Link><div className="ui-muted-soft">{r.talent.headline}</div>{!!r.talent.reviewsCount && <Rating value={r.talent.rating} count={r.talent.reviewsCount} />}</div>
                <b>{r.talent.hourlyRate ? `$${r.talent.hourlyRate}/hr` : ""}</b>
                <MessageButton userId={r.talent._id} />
                <Link to={`/talent/${r.talent._id}`}><Button variant="outline" size="sm">View Profile</Button></Link>
                <ActionMenu actions={[{ label: "Remove", danger: true, icon: <Trash2 size={16} />, onClick: () => remove("talent", r.talent._id) }]} />
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
export default SavedItems;
