import { useState } from "react";
import { Search, Target, Bell, Star } from "lucide-react";
import { Card, DonutWithLegend, EmptyState, PageLoader, Tabs } from "@/components/ui";
import { PageBanner, Panel } from "@/components/common";
import { ApplicationRow } from "@/components/cards";
import { useFetch, useDebounce } from "@/hooks/useFetch";
import { jobsApi } from "@/services";

const SeekerApplications = () => {
  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const s = useDebounce(search);
  const { data, loading } = useFetch<any>(() => jobsApi.myApplications({ status: tab, search: s }), [tab, s]);
  const sum = data?.summary || { total: 0 };
  const slices = [{ label: "In Review", value: sum["In Review"] || 0, color: "#16a34a" }, { label: "Interview", value: sum.Interview || 0, color: "#0ea5e9" }, { label: "Offered", value: sum.Offered || 0, color: "#f59e0b" }, { label: "Rejected", value: sum.Rejected || 0, color: "#f87171" }, { label: "Closed", value: sum.Closed || 0, color: "#cbd5e1" }];
  return (
    <div className="space-y-5">
      <PageBanner title="My Applications" subtitle="Track and manage all the jobs you've applied for in one place." />
      <div className="grid gap-5 xl:grid-cols-[1fr_330px]">
        <Card>
          <Tabs value={tab} onChange={setTab} items={[{ key: "All", label: "All Applications", count: sum.total }, { key: "In Review", label: "In Review", count: sum["In Review"] }, { key: "Interview", label: "Interview", count: sum.Interview }, { key: "Offered", label: "Offered", count: sum.Offered }, { key: "Rejected", label: "Rejected", count: sum.Rejected }]} />
          <div className="my-4 flex items-center gap-2 rounded-xl border border-slate-200 px-3"><Search className="h-4 w-4 text-ink-mute" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by job title or company…" className="w-full bg-transparent py-2.5 text-sm outline-none" /></div>
          {loading && !data ? <PageLoader /> : data?.data?.length ? <div className="divide-y divide-slate-100">{data.data.map((a: any) => <ApplicationRow key={a._id} app={a} />)}</div> : <EmptyState title="No applications yet" text="Jobs you apply for will show up here with live status tracking." />}
        </Card>
        <div className="space-y-5">
          <Panel title="Application Summary"><DonutWithLegend slices={slices} label="Applications" total={sum.total} /></Panel>
          <Panel title="Next Steps"><ul className="space-y-4">{[[Target, "Keep your profile updated", "Add skills, experience and portfolio."], [Bell, "Turn on job alerts", "Get notified about relevant jobs."], [Star, "Follow up (if needed)", "Send a polite message to the employer after a few days."]].map(([I, t, d]: any) => <li key={t} className="flex gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600"><I className="h-5 w-5" /></span><div><b>{t}</b><p className="text-sm text-ink-soft">{d}</p></div></li>)}</ul></Panel>
        </div>
      </div>
    </div>
  );
};
export default SeekerApplications;
