import StaticInfoPage from "@/components/sections/StaticInfoPage";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "/privacy", {
    title: "Privacy Policy | Shubha Kalyana",
    description:
      "How Shubha Kalyana collects, uses, shares and protects your personal information on our website and mobile app.",
  });

export default function PrivacyPage() {
  return (
    <StaticInfoPage
      eyebrow="Privacy"
      title="Privacy Policy – Shubhakalyana.com"
      intro="Shubhakalyana.com is an online matrimonial portal dedicated to providing matchmaking services. This Privacy Policy applies to all websites and mobile applications operated under Shubhakalyana.com. By accessing or using our platform, you consent to the collection, use, storage, and processing of your information in accordance with this Privacy Policy. If you do not agree, please refrain from using our website or apps."
      sections={[
        {
          title: "1. Introduction",
          body: "Shubhakalyana.com is an online matrimonial portal dedicated to providing matchmaking services. This Privacy Policy applies to all websites and mobile applications operated under Shubhakalyana.com. By accessing or using our platform, you consent to the collection, use, storage, and processing of your information in accordance with this Privacy Policy. If you do not agree, please refrain from using our website or apps.",
        },
        {
          title: "2. Information We Collect",
          body: "We may collect the following information from members and visitors:\n\n• Personal details: name, date of birth, email, phone number, mailing address, zip/pin code\n• Profile content: photos, videos, educational qualifications\n• Identity proof documents (with explicit consent) for verification purposes\n• Login credentials: user-specified password\n• Payment details: billing address, credit/debit card information, cheque/demand draft tracking\n• Device and technical data: device ID, log files, geographic location, specifications\n• Social login data: information shared via Facebook, Google, LinkedIn, or other platforms\n• Cookies: used to store login information and enhance user experience",
        },
        {
          title: "3. Use of Information",
          body: "Your information may be used for:\n\n• Authentication and account access\n• Verification and fraud prevention\n• Data analysis, usage trends, and marketing research\n• Improving services and personalization\n• Communication and customer support",
        },
        {
          title: "4. Sharing of Information",
          body: "We may share your information with:\n\n• Affiliates, associates, and subsidiaries for service delivery\n• Regulators and law enforcement agencies when required by law\n• Verification agencies, gateway service providers, and anti-fraud partners\n• Third parties during corporate transactions (merger, acquisition, reorganization, asset sale)\n\nWe are not responsible for the privacy practices of linked third-party websites or apps.",
        },
        {
          title: "5. Data Retention",
          body: "We retain user information:\n\n• For as long as you subscribe to our services\n• To enforce agreements, perform audits, resolve disputes, establish legal defenses, and comply with applicable laws",
        },
        {
          title: "6. Security Measures",
          body: "We implement organizational and technical safeguards to protect your personal information. While we strive to ensure security, please note that no system can guarantee 100% protection over the internet.",
        },
        {
          title: "7. Changes to Privacy Policy",
          body: "We may update this Privacy Policy from time to time without prior notice. All changes will be reflected on the Privacy Policy page.",
        },
        {
          title: "8. Grievance Redressal",
          body: "For any concerns, please contact our Grievance Officer: grievanceofficer@shubhakalyana.com\n\nAvailable: Monday to Saturday, 10 AM – 6 PM IST (excluding Sundays and public holidays)\n\nThe Grievance Officer is appointed as per Section 5(9) of the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.",
        },
      ]}
    />
  );
}