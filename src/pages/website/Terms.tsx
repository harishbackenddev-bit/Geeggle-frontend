import { Briefcase, FileText, Layers, Ban, ShieldCheck, TriangleAlert, User, Users } from "lucide-react";
import LegalPage, { LegalSection } from "@/components/common/LegalPage";

const SECTIONS: LegalSection[] = [
  { icon: <Users size={22} />, title: "Use of the Platform", summary: "Geeggle allows clients to post jobs and freelancers to find, apply, and work on those opportunities.",
    details: ["You must be at least 18 years old (or the age of majority where you live) to use Geeggle.", "We may suspend or limit access to the platform for maintenance, security or to comply with the law."] },
  { icon: <User size={22} />, title: "User Accounts", summary: "You must provide accurate information and keep your account secure and up to date.",
    details: ["You are responsible for everything that happens under your account, including keeping your password and verification codes private.", "Tell us immediately if you suspect unauthorised access. One person or company may not hold multiple accounts to evade restrictions."] },
  { icon: <Briefcase size={22} />, title: "Jobs, Gigs and Agreements", summary: "Clients and freelancers are responsible for agreeing on scope, deliverables, timelines, and payments.",
    details: ["Geeggle helps people connect. Any contract for work is between the client and the freelancer.", "Job posts must be genuine, lawful and accurately described."] },
  { icon: <ShieldCheck size={22} />, title: "User Conduct", summary: "You agree to use Geeggle lawfully and respectfully, without fraud, spam, or harmful activity.",
    details: ["Do not harass, discriminate against, or mislead others, and do not attempt to interfere with or gain unauthorised access to the platform."] },
  { icon: <Ban size={22} />, title: "Prohibited Activities", summary: "Activities such as fake profiles, misleading information, or any form of abuse are not allowed.",
    details: ["We may remove content and suspend or close accounts that break these Terms. Illegal activity may be reported to the authorities."] },
  { icon: <Layers size={22} />, title: "Intellectual Property", summary: "You retain ownership of your content, and grant us a limited license to display it on the platform.",
    details: ["You keep ownership of your profile, portfolio and job content. You give Geeggle a limited, non-exclusive licence to host and display it so the service can work.", "The Geeggle name, logo and software belong to Geeggle."] },
  { icon: <TriangleAlert size={22} />, title: "Limitation of Liability", summary: "Geeggle is a marketplace and is not responsible for the outcome of projects between users.",
    details: ["The platform is provided “as is”. To the extent permitted by law, Geeggle is not liable for indirect or consequential losses arising from your use of the platform or from work done between users."] },
  { icon: <FileText size={22} />, title: "Changes to Terms", summary: "We may update these Terms from time to time. Continued use of the platform means you accept the updated Terms.",
    details: ["We will update the “Last Updated” date and notify you of significant changes through the platform."] },
];

const Terms = () => (
  <LegalPage title="Terms & Conditions" subtitle="Please read these terms carefully before using Geeggle." icon={<FileText size={64} strokeWidth={1.4} />} updated="Dec 3, 2026"
    intro="These Terms & Conditions (“Terms”) govern your use of Geeggle, a freelance jobs platform that connects clients with freelancers for jobs and gigs. By creating an account or using our platform, you agree to these Terms." sections={SECTIONS} />
);
export default Terms;
