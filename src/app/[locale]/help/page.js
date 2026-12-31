import StaticInfoPage from "@/components/sections/StaticInfoPage";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "/help", {
    title: "Help & Support | Shubha Kalyana",
    description:
      "Find quick help for registration, verification, profile access and account support on Shubha Kalyana.",
  });

export default function HelpPage() {
  return (
    <>
      <StaticInfoPage
        eyebrow="Support"
        title="Help & Support"
        intro="Find quick help for registration, verification, profile access, and account support."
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
            body: "• Incorrect profile information\n• Phone number is incorrect or unreachable\n• More than one profile on Shubhakalyana.com\n• Photo belongs to someone else\n• Not responding\n\nDescribe the issue in your own words when submitting a report.",
          },
          {
            title: "2. Inappropriate / Unacceptable Behaviour",
            body: "• Member uses abusive or indecent language\n• Member calls or texts me repeatedly\n• Looking for dating or casual relationship\n• Asking for money / scammer\n\nDescribe the issue in your own words when submitting a report.",
          },
          {
            title: "3. I Know This Person",
            body: "• Member is already married or engaged\n• Told by member over chat or phone\n• Found through social media or acquaintance\n• Duplicate / fraud profile\n\nDescribe the issue in your own words when submitting a report.",
          },
          {
            title: "4. Photo Related",
            body: "• Irrelevant photo\n• Inappropriate or indecent photo\n• Photo belongs to someone else\n\nDescribe the issue in your own words when submitting a report.",
          },
          {
            title: "5. Other Reason",
            body: "If none of the above apply, describe your issue in your own words and our team will review it.",
          },
        ]}
      />
<section className="bg-white pb-16 pt-2 sm:pb-20">
  <div className="mx-auto flex max-w-[920px] flex-col items-center gap-5 px-4 sm:flex-row sm:justify-center sm:px-6 lg:px-8">
    <Link
      href="/contact"
      className="inline-flex h-11 w-40 items-center justify-center rounded-md bg-[#dc1739] px-5 text-sm font-semibold text-white transition hover:bg-[#bd1230]"
    >
      Contact Us
    </Link>
  </div>
</section>
    </>
  );
}