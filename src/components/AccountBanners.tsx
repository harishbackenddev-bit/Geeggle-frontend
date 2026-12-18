import { useEffect, useState } from "react";
import { BellRing, MailWarning, X } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { getConfig } from "@/lib/config";
import { enablePush, pushPermission } from "@/lib/push";
import { errMsg } from "@/lib/api";
import { userApi } from "@/services";

const dismissed = (k: string) => { try { return localStorage.getItem(k) === "1"; } catch { return false; } };
const dismiss = (k: string) => { try { localStorage.setItem(k, "1"); } catch { /* ignore */ } };

/** Dashboard banners: verify email, enable push notifications. */
const AccountBanners = () => {
  const { user, setUser } = useAuth();
  const [canPush, setCanPush] = useState(false);
  const [hidePush, setHidePush] = useState(() => dismissed("gg_push_dismissed"));
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { getConfig().then((c) => setCanPush(!!c.firebase && c.features.push && pushPermission() === "default")); }, []);

  const sendCode = async () => { setBusy(true); try { const r = await userApi.sendEmailVerification(); toast.success(r.data.message); setCodeSent(true); } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); } };
  const confirm = async () => { setBusy(true); try { await userApi.confirmEmailVerification(code); setUser({ ...user!, emailVerified: true }); toast.success("Email verified"); } catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); } };
  const turnOn = async () => {
    const ok = await enablePush(true).catch(() => false);
    toast[ok ? "success" : "error"](ok ? "Push notifications enabled" : "Notifications were not enabled – check your browser permission");
    setHidePush(true);
  };

  return (
    <>
      {user && !user.emailVerified && (
        <div className="account-banner">
          <MailWarning size={20} />
          <div className="account-banner__text"><b>Verify your email</b><span>Confirm {user.email} to secure your account and receive updates.</span></div>
          {codeSent ? (
            <div className="account-banner__actions">
              <input className="account-banner__code" inputMode="numeric" maxLength={6} placeholder="123456" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
              <Button size="sm" loading={busy} onClick={confirm} disabled={code.length !== 6}>Verify</Button>
              <button type="button" className="link-btn" onClick={sendCode}>Resend</button>
            </div>
          ) : <Button size="sm" loading={busy} onClick={sendCode}>Send code</Button>}
        </div>
      )}
      {canPush && !hidePush && (
        <div className="account-banner">
          <BellRing size={20} />
          <div className="account-banner__text"><b>Turn on push notifications</b><span>Get instant alerts for messages, applications and new jobs.</span></div>
          <div className="account-banner__actions">
            <Button size="sm" onClick={turnOn}>Enable</Button>
            <button type="button" className="account-banner__x" aria-label="Dismiss" onClick={() => { dismiss("gg_push_dismissed"); setHidePush(true); }}><X size={16} /></button>
          </div>
        </div>
      )}
    </>
  );
};
export default AccountBanners;
