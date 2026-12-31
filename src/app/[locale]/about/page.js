import AboutContainer from "@/pageModules/about/AboutContainer";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "/about", {
    title: "About Us | Shubha Kalyana",
    description:
      "Learn about Shubha Kalyana - Karnataka's most trusted matchmaking platform.",
  });

export default function AboutPage() {
  return (
    <main className="w-full overflow-x-hidden">
      <AboutContainer />
    </main>
  );
}