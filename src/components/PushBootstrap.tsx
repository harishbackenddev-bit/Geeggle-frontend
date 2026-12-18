import { useEffect } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import { enablePush, listenForeground, pushPermission } from "@/lib/push";

/** Mounted once: re-registers the FCM token after login (if already allowed) and shows foreground pushes as toasts. */
const PushBootstrap = () => {
  const { user } = useAuth();
  const uid = user?._id;
  useEffect(() => {
    if (!uid || user?.notificationPrefs?.push === false) return;
    let off: (() => void) | undefined, dead = false;
    (async () => {
      if (pushPermission() === "granted") await enablePush(false).catch(() => undefined);
      const un = await listenForeground((p) => {
        window.dispatchEvent(new Event("geeggle:notification"));
        toast.custom((t) => (
          <Link to={p.link || "/"} onClick={() => toast.dismiss(t.id)} className="push-toast">
            <b>{p.title}</b>{p.body && <span>{p.body}</span>}
          </Link>
        ), { duration: 6000 });
      }).catch(() => () => undefined);
      if (dead) un(); else off = un;
    })();
    return () => { dead = true; off?.(); };
  }, [uid, user?.notificationPrefs?.push]);
  return null;
};
export default PushBootstrap;
