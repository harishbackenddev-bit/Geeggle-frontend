import { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import toast from "react-hot-toast";
import { Button, Card, CompanyLogo, Input, Textarea } from "@/components/ui";
import { PageBanner } from "@/components/common";
import { useFetch } from "@/hooks/useFetch";
import { userApi } from "@/services";
import { errMsg } from "@/lib/api";

const CompanyProfile = () => {
  const { data, reload } = useFetch<any>(() => userApi.company(), []);
  const [d, setD] = useState<any>({ name: "", website: "", industry: "", size: "", location: "", about: "", logo: "" });
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (data?.data) setD((s: any) => ({ ...s, ...data.data })); }, [data]);
  const set = (k: string, v: string) => setD((s: any) => ({ ...s, [k]: v }));
  const logo = async (f?: File) => { if (!f) return; try { const r = await userApi.uploadAvatar(f); set("logo", r.data.data.avatar); toast.success("Logo uploaded – click Save"); } catch (e) { toast.error(errMsg(e)); } };
  const save = async () => { setBusy(true); try { await userApi.updateCompany({ name: d.name, website: d.website, industry: d.industry, size: d.size, location: d.location, about: d.about, logo: d.logo }); toast.success("Company profile saved"); reload(); } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); } };
  return (
    <div className="space-y-5"><PageBanner title="Company Profile" subtitle="Tell talent who you are — verified, complete profiles get more applicants." />
      <Card className="space-y-5 p-6">
        <div className="flex items-center gap-4"><span className="relative"><CompanyLogo name={d.name} logo={d.logo} size={88} /><button onClick={() => ref.current?.click()} className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-white" aria-label="Upload logo"><Camera className="h-4 w-4" /></button></span><p className="text-sm text-ink-soft">JPG or PNG up to 5MB</p><input hidden ref={ref} type="file" accept="image/png,image/jpeg" onChange={(e) => logo(e.target.files?.[0])} /></div>
        <div className="grid gap-4 sm:grid-cols-2"><Input label="Company name" required value={d.name} onChange={(e) => set("name", e.target.value)} /><Input label="Website" value={d.website || ""} onChange={(e) => set("website", e.target.value)} placeholder="https://" /><Input label="Industry" value={d.industry || ""} onChange={(e) => set("industry", e.target.value)} /><Input label="Company size" value={d.size || ""} onChange={(e) => set("size", e.target.value)} placeholder="e.g. 11-50" /><Input label="Location" value={d.location || ""} onChange={(e) => set("location", e.target.value)} /></div>
        <Textarea label="About" maxChars={1000} value={d.about || ""} onChange={(e) => set("about", e.target.value)} />
        <Button loading={busy} onClick={save}>Save Changes</Button>
      </Card></div>
  );
};
export default CompanyProfile;
