import { getConfig } from "./config";

const ROLE_KEY = "gg_social_role";
const STATE_KEY = "gg_social_state";
export type SocialProvider = "google" | "linkedin" | "apple";

export const callbackUrl = (p: "google" | "linkedin") => `${window.location.origin}/auth/callback/${p}`;
const rand = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");

export const rememberRole = (role?: "seeker" | "employer") => (role ? sessionStorage.setItem(ROLE_KEY, role) : sessionStorage.removeItem(ROLE_KEY));
export const takeRole = () => { const r = sessionStorage.getItem(ROLE_KEY) as "seeker" | "employer" | null; sessionStorage.removeItem(ROLE_KEY); return r || undefined; };

export const takeState = (expected: string | null) => {
  const s = sessionStorage.getItem(STATE_KEY);
  sessionStorage.removeItem(STATE_KEY);
  return !!s && s === expected;
};

/** Full-page redirect flows (Google id_token, LinkedIn authorization code). */
export const startRedirectLogin = async (provider: "google" | "linkedin") => {
  const cfg = (await getConfig()).social[provider];
  if (!cfg) throw new Error(`${provider === "google" ? "Google" : "LinkedIn"} login is not configured yet`);
  const state = rand();
  sessionStorage.setItem(STATE_KEY, state);
  const base = provider === "google" ? "https://accounts.google.com/o/oauth2/v2/auth" : "https://www.linkedin.com/oauth/v2/authorization";
  const params = new URLSearchParams(
    provider === "google"
      ? { client_id: cfg.clientId, redirect_uri: callbackUrl("google"), response_type: "id_token", scope: "openid email profile", nonce: rand(), state, prompt: "select_account" }
      : { client_id: cfg.clientId, redirect_uri: callbackUrl("linkedin"), response_type: "code", scope: "openid profile email", state }
  );
  window.location.href = `${base}?${params}`;
};

declare global { interface Window { AppleID?: any } }

const loadScript = (src: string) =>
  new Promise<void>((res, rej) => {
    if (document.querySelector(`script[src="${src}"]`)) return res();
    const s = document.createElement("script");
    s.src = src; s.async = true; s.onload = () => res(); s.onerror = () => rej(new Error("Could not load Apple sign-in"));
    document.head.appendChild(s);
  });

/** Apple: popup via Sign in with Apple JS. Returns the id_token (+ name on first authorisation). */
export const appleSignIn = async () => {
  const cfg = (await getConfig()).social.apple;
  if (!cfg) throw new Error("Apple login is not configured yet");
  await loadScript("https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js");
  window.AppleID.auth.init({ clientId: cfg.clientId, scope: "name email", redirectURI: cfg.redirectUri, state: rand(), usePopup: true });
  try {
    const r = await window.AppleID.auth.signIn();
    const n = r.user?.name;
    return { idToken: r.authorization.id_token as string, fullName: n ? [n.firstName, n.lastName].filter(Boolean).join(" ") : undefined };
  } catch (e: any) {
    if (e?.error === "popup_closed_by_user" || e?.error === "user_cancelled_authorize") return null;
    throw new Error("Apple sign-in failed");
  }
};
