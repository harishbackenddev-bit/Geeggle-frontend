import { websiteApi } from "@/services";

export interface PublicConfig {
  social: {
    google: { clientId: string } | null;
    linkedin: { clientId: string } | null;
    apple: { clientId: string; redirectUri: string } | null;
  };
  firebase: { apiKey: string; authDomain: string; projectId: string; storageBucket?: string; messagingSenderId: string; appId: string; vapidKey: string } | null;
  features: { sms: boolean; whatsapp: boolean; push: boolean; email: boolean };
}

const EMPTY: PublicConfig = { social: { google: null, linkedin: null, apple: null }, firebase: null, features: { sms: false, whatsapp: false, push: false, email: false } };

let cached: Promise<PublicConfig> | null = null;
/** Public runtime config (social client IDs, Firebase web config, feature flags) served by the backend – one place to configure. */
export const getConfig = () =>
  (cached ||= websiteApi.config().then((r) => r.data.data as PublicConfig).catch(() => { cached = null; return EMPTY; }));
