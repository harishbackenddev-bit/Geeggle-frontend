import { useState } from "react";
import { CheckCircle2, Clock, CreditCard, FileBarChart, Layers, Search } from "lucide-react";
import toast from "react-hot-toast";
import { ActionMenu, Avatar, Badge, Button, Card, DonutWithLegend, EmptyState, PageLoader, StatusBadge, StatusTracker, Tabs } from "@/components/ui";
import { PageBanner, Panel, QuickActionList } from "@/components/common";
import { useFetch } from "@/hooks/useFetch";
import { employerApi } from "@/services";
import { formatDate } from "@/lib/utils";

const MyHires = () => {
  const [tab, setTab] = useState("Active Work");
  const { data, loading, reload } = useFetch<any>(() => employerApi.hires({ tab }), [tab]);
  const o = data?.overview || { total: 0, active: 0, upcoming: 0, completed: 0 };
  const toggleMilestone = async (h: any, i: number) => {
    const milestones = h.milestones.map((m: any, j: number) => (j === i ? { ...m, status: m.status === "Completed" ? "Pending" : "Completed" } : m));
    await employerApi.updateHire(h._id, { milestones }); reload();
  };
  return (
    <div className="space-y-5">
      <PageBanner title="My Hires & Work" subtitle="Manage your hired talent, track progress, and handle payments in one place." />
      <div className="grid gap-5 xl:grid-cols-[1fr_330px]">
        <Card>
          <Tabs value={tab} onChange={setTab} items={[{ key: "Active Work", label: "Active Work", count: o.active }, { key: "Upcoming", label: "Upcoming", count: o.upcoming }, { key: "Completed", label: "Completed", count: o.completed }, { key: "All Hires", label: "All Hires" }]} />
          {loading && !data ? <PageLoader /> : !data?.data?.length ? <div className="mt-4"><EmptyState title="No hires here yet" text="When you hire talent from applications, they'll appear here." /></div> : (
            <div className="mt-4 space-y-4">{data.data.map((h: any) => (
              <div key={h._id} className="rounded-xl2 border border-slate-100 p-5">
                <div className="flex flex-wrap items-center gap-4"><Avatar src={h.talent?.avatar} name={h.talent?.fullName} size={52} />
                  <div className="min-w-0 flex-1"><b className="text-lg">{h.talent?.fullName}</b><div className="text-sm text-ink-soft">{h.talent?.headline}</div><div className="mt-1 flex gap-4 text-xs text-ink-soft"><span>Job: {h.title}</span><span>Hired: {formatDate(h.hiredAt)}</span></div></div>
                  <div className="text-right"><b className="text-lg">${h.amount.toLocaleString()}</b> <span className="text-sm text-ink-soft">({h.priceType})</span></div><StatusBadge status={h.status} />
                  <ActionMenu actions={[{ label: "Mark completed", onClick: async () => { await employerApi.updateHire(h._id, { status: "Completed" }); toast.success("Marked completed"); reload(); } }]} /></div>
                {h.milestones?.length > 0 ? (
                  <div className="mt-4 flex flex-wrap items-center gap-4"><span className="text-sm font-semibold">Milestones ({h.milestones.filter((m: any) => m.status === "Completed").length}/{h.milestones.length})</span>
                    <div className="flex flex-wrap gap-2">{h.milestones.map((m: any, i: number) => <button key={i} onClick={() => toggleMilestone(h, i)}><Badge tone={m.status === "Completed" ? "green" : "gray"}>{m.status === "Completed" ? "✓ " : ""}{m.title}</Badge></button>)}</div></div>
                ) : <div className="mt-4 flex flex-wrap gap-6 text-sm text-ink-soft"><span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{h.hoursLogged} hrs logged</span><span>This week: <b className="text-ink">{h.hoursThisWeek} hrs</b></span><span>Total: <b className="text-ink">${h.totalPaid}</b></span></div>}
              </div>))}</div>
          )}
        </Card>
        <div className="space-y-5">
          <Panel title="Work Overview"><DonutWithLegend label="Total Hires" total={o.total} slices={[{ label: "Active Work", value: o.active, color: "#16a34a" }, { label: "Upcoming", value: o.upcoming, color: "#4ade80" }, { label: "Completed", value: o.completed, color: "#86efac" }]} /></Panel>
          <Panel title="Quick Actions"><QuickActionList items={[{ label: "Post a New Job", to: "/employer/post-job", icon: <Layers className="h-4 w-4" /> }, { label: "Find Talent", to: "/talent", icon: <Search className="h-4 w-4" /> }, { label: "Manage Payments", to: "/settings?tab=billing", icon: <CreditCard className="h-4 w-4" /> }, { label: "Work Reports", to: "/employer/hires", icon: <FileBarChart className="h-4 w-4" /> }]} /></Panel>
          <Panel title="Recently Completed" link="/employer/hires">{data?.recentlyCompleted?.map((h: any) => <div key={h._id} className="flex items-center gap-3 py-2"><CheckCircle2 className="h-5 w-5 text-brand-600" /><div className="flex-1"><b className="text-sm">{h.title}</b><div className="text-xs text-ink-soft">by {h.talent?.fullName}</div></div></div>)}{!data?.recentlyCompleted?.length && <p className="text-sm text-ink-soft">Nothing completed yet.</p>}</Panel>
        </div>
      </div>
    </div>
  );
};
export default MyHires;
