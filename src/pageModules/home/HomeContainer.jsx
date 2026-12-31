import HeroSection from "@/components/sections/HeroSection";
import FeatureSection from "@/components/sections/FeatureSection";
import CasteBrowseSection from "@/components/sections/CasteBrowseSection";
import AppDownloadSection from "@/components/sections/AppDownloadSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";
import Container from "@/components/layout/Container";

export default function HomeContainer() {
  return (
    <main className="bg-white">
      <Container>
        <HeroSection />
        <FeatureSection />
        <CasteBrowseSection />
        <AppDownloadSection compactMobile />
        <FAQSection />
        <ContactSection compactMobile tightMobileTop />
      </Container>
    </main>
  );
}
