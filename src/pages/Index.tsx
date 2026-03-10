import HeroSection from "@/components/HeroSection";
import OfficeLifeSection from "@/components/OfficeLifeSection";
import QuotesSection from "@/components/QuotesSection";
import NeighborhoodSection from "@/components/NeighborhoodSection";
import CareSection from "@/components/CareSection";
import OpenRolesSection from "@/components/OpenRolesSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <main className="bg-background text-foreground">
      <HeroSection />
      <OfficeLifeSection />
      <QuotesSection />
      <NeighborhoodSection />
      <CareSection />
      <OpenRolesSection />
      <FooterSection />
    </main>
  );
};

export default Index;
