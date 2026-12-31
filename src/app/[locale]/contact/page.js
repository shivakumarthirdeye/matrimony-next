import ContactSection from "@/components/sections/ContactSection";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "/contact", {
    title: "Contact Us | Shubha Kalyana",
    description:
      "Get in touch with Shubha Kalyana for help with registration, membership and profile verification. Call +91 96866 83147 or email support@shubhakalyana.com.",
  });

export default function ContactPage() {
  return <ContactSection />;
}
