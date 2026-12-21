import { FileText, Layers, Settings, ShieldCheck, SlidersHorizontal, User, Users } from "lucide-react";
import { Link } from "react-router-dom";
import LegalPage, { LegalSection } from "@/components/common/LegalPage";

const SECTIONS: LegalSection[] = [
  { icon: <Layers size={22} />, title: "Introduction", summary: "This Privacy Policy explains how Geeggle collects, uses, shares, and protects your personal information when you use our website or mobile platform." },
  { icon: <User size={22} />, title: "Information We Collect", summary: "We collect information you provide (e.g., name, email, profile, skills, job posts), as well as usage data (e.g., device, browser, IP, and activity on the platform).",
    details: ["If you sign in with Google, LinkedIn or Apple we receive your name, email address and profile picture from that provider.", "If you add a phone number or enable push notifications we store the number and a device token to deliver codes and alerts."] },
  { icon: <Settings size={22} />, title: "How We Use Your Information", summary: "We use your information to create and manage your account, match jobs and talent, enable communication, improve our services, and ensure platform safety.",
    details: ["We send service messages such as verification codes, application updates and security alerts. Marketing messages are sent only if you have not turned them off in Settings."] },
  { icon: <Users size={22} />, title: "Information Sharing", summary: "We do not sell your personal information. We may share limited information with service providers who help us run the platform (e.g., hosting, analytics, and security).",
    details: ["Providers we use include email, SMS/WhatsApp and push-notification services. They may process your data only to provide their service to us.", "Your public profile details are visible to other users according to your Privacy & Visibility settings."] },
  { icon: <ShieldCheck size={22} />, title: "Data Security", summary: "We use industry-standard security measures to protect your data against unauthorized access, loss, or misuse.",
    details: ["Passwords are stored hashed, and you can add two-factor authentication. No system is completely secure, so please keep your credentials private."] },
  { icon: <SlidersHorizontal size={22} />, title: "Your Choices", summary: "You can update your profile, manage your communication preferences, or request account deletion at any time.",
    details: ["Use Settings to change notification and privacy options, disconnect sign-in providers or delete your account. Deleting your account removes your profile, jobs, applications and messages."] },
  { icon: <FileText size={22} />, title: "Changes to This Policy", summary: "We may update this Privacy Policy from time to time. We will notify you of significant changes through the platform." },
];

const Privacy = () => (
  <LegalPage title="Privacy Policy" subtitle="How we collect, use, and protect your information on Geeggle." icon={<ShieldCheck size={64} strokeWidth={1.4} />} updated="Dec 3, 2026" sections={SECTIONS}
    footer={<>Questions about this Privacy Policy? <Link to="/contact">Contact us</Link>. See also our <Link to="/cookies">Cookie Policy</Link>.</>} />
);
export default Privacy;
