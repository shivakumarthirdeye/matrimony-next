import HomeContainer from "@/pageModules/home/HomeContainer";
import { SITE_DESCRIPTION, SITE_TITLE, pageMetadata, siteStructuredData } from "@/lib/seo";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "", { title: SITE_TITLE, description: SITE_DESCRIPTION });

// "<" escaped so the JSON can never close the script tag early.
const structuredData = JSON.stringify(siteStructuredData()).replace(/</g, "\\u003c");

export default function Page() {
  return (
    <main className="w-full overflow-x-hidden">
      {/* Site name + organisation details for Google (not shown on the page) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      <HomeContainer />
    </main>
  );
}