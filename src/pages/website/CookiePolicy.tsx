import { BarChart3, Cookie, Info, RefreshCw, Settings2, ShieldCheck, SlidersHorizontal, Smartphone, Users } from "lucide-react";
import { Link } from "react-router-dom";
import LegalPage, { LegalSection } from "@/components/common/LegalPage";

const SECTIONS: LegalSection[] = [
  { icon: <Info size={22} />, title: "What Are Cookies?", summary: "Small files stored on your device that help a website remember you.",
    details: ["Cookies and similar technologies (such as local storage) are small pieces of data saved in your browser. They let Geeggle keep you signed in, remember your preferences and understand how the platform is used.", "In this policy, “cookies” means cookies, local storage, session storage and similar technologies."] },
  { icon: <ShieldCheck size={22} />, title: "Essential Cookies", summary: "Needed for sign-in, security and the platform to work.",
    details: ["These keep you logged in, protect your account and help us detect abuse. Examples: your sign-in session token, the CSRF/anti-abuse state used during Google, LinkedIn and Apple sign-in, and your cookie choice.", "Essential cookies cannot be switched off because the platform will not work without them."] },
  { icon: <SlidersHorizontal size={22} />, title: "Preference Cookies", summary: "Remember your settings such as filters, theme and dismissed banners.",
    details: ["We store small preferences in your browser, for example the tab you last used, dismissed reminders and whether you hid the notification prompt.", "These make Geeggle more convenient and are stored only on your device."] },
  { icon: <BarChart3 size={22} />, title: "Analytics Cookies", summary: "Help us understand how Geeggle is used so we can improve it.",
    details: ["With your consent, we may use analytics tools to measure page visits, popular searches and errors. This data is aggregated and is not used to identify you personally.", "You can decline analytics cookies without affecting your use of the platform."] },
  { icon: <Smartphone size={22} />, title: "Notifications & Device Tokens", summary: "If you enable push notifications, a device token is stored.",
    details: ["When you allow browser push notifications, Firebase Cloud Messaging creates a token for your browser. We store it with your account so we can deliver alerts about messages, applications and job matches.", "You can turn push notifications off any time in Settings → Email & Notifications, or from your browser's site settings. Turning them off removes the token."] },
  { icon: <Users size={22} />, title: "Third-Party Cookies", summary: "Sign-in and notification providers may set their own cookies.",
    details: ["If you sign in with Google, LinkedIn or Apple, or enable push notifications through Google Firebase, those providers may set or read cookies under their own privacy policies.", "We do not sell your data to advertisers."] },
  { icon: <Settings2 size={22} />, title: "Managing Cookies", summary: "Control cookies from your browser settings at any time.",
    details: ["Most browsers let you view, block or delete cookies. Blocking essential cookies may stop you from signing in or using parts of Geeggle.", "To clear what Geeggle stored, sign out and clear site data for this website in your browser settings."] },
  { icon: <RefreshCw size={22} />, title: "Changes to This Policy", summary: "We may update this policy from time to time.",
    details: ["When we make significant changes we will update the “Last Updated” date and, where appropriate, notify you through the platform."] },
];

const CookiePolicy = () => (
  <LegalPage title="Cookie Policy" subtitle="How Geeggle uses cookies and similar technologies." icon={<Cookie size={64} strokeWidth={1.4} />} updated="Dec 3, 2026"
    intro="This Cookie Policy explains what cookies are, how Geeggle uses them and the choices you have." sections={SECTIONS}
    footer={<>Questions about cookies? Read our <Link to="/privacy">Privacy Policy</Link> or <Link to="/contact">contact us</Link>.</>} />
);
export default CookiePolicy;
