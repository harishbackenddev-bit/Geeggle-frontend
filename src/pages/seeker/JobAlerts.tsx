import { FormEvent, useState } from "react";
import { Bell, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { Button, Card, EmptyState, Input, Select, Toggle } from "@/components/ui";
import { PageBanner } from "@/components/common";
import { CATEGORIES, JOB_TYPES } from "@/constants";
import { useFetch } from "@/hooks/useFetch";
import { jobsApi } from "@/services";
import { errMsg } from "@/lib/api";

const JobAlerts = () => {
  const { data, reload } = useFetch<any>(() => jobsApi.alerts(), []);
  const [f, setF] = useState({ keywords: "", category: "", location: "", jobType: "", frequency: "daily" });
  const set = (k: string, v: string) => setF((s) => ({ ...s, [k]: v }));
  const add = async (e: FormEvent) => { e.preventDefault(); try { await jobsApi.createAlert(f); toast.success("Alert created"); setF({ keywords: "", category: "", location: "", jobType: "", frequency: "daily" }); reload(); } catch (er) { toast.error(errMsg(er)); } };
  return (
    <div className="stack">
      <PageBanner title="Job Alerts" subtitle="Get notified when jobs matching your criteria are posted." icon={<Bell />} />
      <div className="split split--form">
        <Card><h3 className="card-title">Create an alert</h3>
          <form onSubmit={add} className="form-stack form-stack--tight"><Input label="Keywords" value={f.keywords} onChange={(e) => set("keywords", e.target.value)} placeholder="e.g. WordPress" /><Select label="Category" value={f.category} onChange={(e) => set("category", e.target.value)} placeholder="Any category" options={CATEGORIES.map((c) => c.name)} /><Input label="Location" value={f.location} onChange={(e) => set("location", e.target.value)} /><Select label="Job type" value={f.jobType} onChange={(e) => set("jobType", e.target.value)} placeholder="Any type" options={JOB_TYPES} /><Select label="Frequency" value={f.frequency} onChange={(e) => set("frequency", e.target.value)} options={["instant", "daily", "weekly"]} /><Button full>Create alert</Button></form></Card>
        <Card><h3 className="card-title">Your alerts</h3>
          {!data?.data?.length ? <EmptyState title="No alerts yet" text="Create one to get notified about new jobs." /> : <ul className="divided list-reset">{data.data.map((a: any) => (
            <li key={a._id} className="alert-row"><div className="alert-row__main"><b>{a.keywords || a.category}</b><div className="ui-muted-soft alert-row__sub">{[a.category, a.location, a.jobType, a.frequency].filter(Boolean).join(" · ")}</div></div><Toggle checked={a.active} onChange={async (v) => { await jobsApi.updateAlert(a._id, { active: v }); reload(); }} label="Active" /><button onClick={async () => { await jobsApi.deleteAlert(a._id); reload(); }} className="ui-icon-link ui-icon-link--danger" aria-label="Delete"><Trash2 size={16} /></button></li>))}</ul>}</Card>
      </div>
    </div>
  );
};
export default JobAlerts;
