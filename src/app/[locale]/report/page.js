import StaticInfoPage from "@/components/sections/StaticInfoPage";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "/report", {
    title: "Report a User | Shubha Kalyana",
    description:
      "Report fake profiles, harassment or inappropriate behaviour on Shubha Kalyana. Our moderation team reviews every report.",
  });

export default function ReportPage() {
  return (
    <StaticInfoPage
      eyebrow="Report"
      title="Report User – Shubhakalyana.com"
      intro="Your safety matters to us. If you experience any of the issues below, let us know and our moderation team will review it promptly."
      sections={[
        {
          title: "Reportable Violations",
          body: "• Obscene or inappropriate emails sent by a member\n• Fraudulent or obscene profiles suspected to contain false information\n• Harassing emails or repeated unwanted communication\n• Fake or misleading photographs used in a profile\n• Solicitation attempts from businesses or individuals (ads, promotions, unrelated material)",
        },
        {
          title: "How to Report",
          body: (
            <>
              Call us at{" "}
              <a href="tel:+919686683147" className="font-semibold text-[#dc1739] hover:underline">
                +91 96866 83147
              </a>{" "}
              (10 AM – 7 PM)
              <br />
              <br />
              Email us at{" "}
              <a href="mailto:support@shubhakalyana.com" className="font-semibold text-[#dc1739] hover:underline">
                support@shubhakalyana.com
              </a>{" "}
              with details of the violation.
            </>
          ),
        },
        {
          title: "Disclaimer",
          body: "All reports are treated confidentially and handled promptly. Our moderation team will review the complaint and take necessary action.",
        },
        {
          title: "1. Obscene / Fake / Misleading Profile",
          body: "• Incorrect profile information\n• Phone number is incorrect or unreachable\n• More than one profile on Shubhakalyana.com\n• Photo belongs to someone else\n• Not responding",
        },
        {
          title: "2. Inappropriate / Unacceptable Behaviour",
          body: "• Member uses abusive or indecent language\n• Member calls or texts me repeatedly\n• Looking for dating or casual relationship\n• Asking for money / scammer",
        },
        {
          title: "3. I Know This Person",
          body: "• Member is already married or engaged\n• Told by member over chat or phone\n• Found through social media or acquaintance\n• Duplicate / fraud profile",
        },
        {
          title: "4. Photo Related",
          body: "• Irrelevant photo\n• Inappropriate or indecent photo\n• Photo belongs to someone else",
        },
        {
          title: "5. Other Reason",
          body: "If none of the above apply, describe your issue in your own words and our team will review it.",
        },
      ]}
    />
  );
}
