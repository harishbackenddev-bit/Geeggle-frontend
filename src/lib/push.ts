import { getConfig } from "./config";
import { userApi } from "@/services";

const TOKEN_KEY = "gg_fcm_token";

export const pushSupported = () =>
  typeof window !== "undefined" && "Notification" in window && "serviceWorker" in navigator && "PushManager" in window;

export const pushPermission = (): NotificationPermission | "unsupported" => (pushSupported() ? Notification.permission : "unsupported");

const getMessagingBits = async () => {
  const cfg = (await getConfig()).firebase;
  if (!cfg || !pushSupported()) return null;
  const [{ initializeApp, getApps }, { getMessaging, getToken, deleteToken, onMessage, isSupported }] = await Promise.all([import("firebase/app"), import("firebase/messaging")]);
  if (!(await isSupported())) return null;
  const { vapidKey, ...webCfg } = cfg;
  const app = getApps()[0] ?? initializeApp(webCfg);
  const reg = await navigator.serviceWorker.register(`/firebase-messaging-sw.js?cfg=${encodeURIComponent(JSON.stringify(webCfg))}`);
  return { messaging: getMessaging(app), getToken, deleteToken, onMessage, vapidKey, reg };
};

/** Ask permission (if needed), fetch the FCM token and register it with the backend. Returns true when push is active. */
export const enablePush = async (ask = true): Promise<boolean> => {
  if (!pushSupported()) return false;
  if (Notification.permission === "denied") return false;
  if (Notification.permission === "default") {
    if (!ask) return false;
    if ((await Notification.requestPermission()) !== "granted") return false;
  }
  const bits = await getMessagingBits();
  if (!bits) return false;
  const token = await bits.getToken(bits.messaging, { vapidKey: bits.vapidKey, serviceWorkerRegistration: bits.reg });
  if (!token) return false;
  if (localStorage.getItem(TOKEN_KEY) !== token) await userApi.registerDevice(token);
  else await userApi.registerDevice(token).catch(() => undefined); // keep lastUsedAt fresh / re-link to the current user
  localStorage.setItem(TOKEN_KEY, token);
  return true;
};

/** Remove this browser's token (on logout or when the user turns push off). */
export const disablePush = async () => {
  const token = localStorage.getItem(TOKEN_KEY);
  localStorage.removeItem(TOKEN_KEY);
  try {
    if (token) await userApi.unregisterDevice(token);
    const bits = await getMessagingBits();
    if (bits) await bits.deleteToken(bits.messaging);
  } catch { /* ignore */ }
};

export const isPushActive = () => pushSupported() && Notification.permission === "granted" && !!localStorage.getItem(TOKEN_KEY);

/** Foreground messages (tab open): invoke callback so the UI can toast + refresh. Returns unsubscribe. */
export const listenForeground = async (cb: (p: { title: string; body?: string; link?: string }) => void) => {
  const bits = await getMessagingBits();
  if (!bits) return () => undefined;
  return bits.onMessage(bits.messaging, (payload: any) => {
    const d = payload.data || {};
    cb({ title: payload.notification?.title || d.title || "Geeggle", body: payload.notification?.body || d.body, link: d.link });
  });
};
