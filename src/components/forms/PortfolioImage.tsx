import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import toast from "react-hot-toast";
import { userApi } from "@/services";
import { errMsg } from "@/lib/api";
import { assetUrl } from "@/lib/utils";

const MAX_MB = 5;

/** Image picker for one portfolio item: uploads immediately, shows a preview, lets you replace/remove. */
const PortfolioImage = ({ value, onChange }: { value?: string; onChange: (url: string) => void }) => {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const pick = async (file?: File) => {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return toast.error("Use a JPG, PNG or WEBP image");
    if (file.size > MAX_MB * 1024 * 1024) return toast.error(`Image must be under ${MAX_MB}MB`);
    setBusy(true);
    try { onChange((await userApi.uploadPortfolioImage(file)).data.data.url); }
    catch (e) { toast.error(errMsg(e, "Image upload failed")); }
    finally { setBusy(false); if (ref.current) ref.current.value = ""; }
  };

  return (
    <div className="pf-image">
      <button type="button" className="pf-image__box" onClick={() => ref.current?.click()} disabled={busy} aria-label={value ? "Change image" : "Add image"}>
        {value ? <img src={assetUrl(value)} alt="" /> : <span><ImagePlus size={22} />{busy ? "Uploading…" : "Add image"}</span>}
        {value && busy && <span className="pf-image__busy">Uploading…</span>}
      </button>
      {value && !busy && <button type="button" className="pf-image__remove" aria-label="Remove image" onClick={() => onChange("")}><X size={14} /></button>}
      <input ref={ref} type="file" hidden accept="image/jpeg,image/png,image/webp" onChange={(e) => pick(e.target.files?.[0])} />
    </div>
  );
};
export default PortfolioImage;