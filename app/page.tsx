import { CtaFooter } from "./_components/CtaFooter";
import { FaqSection } from "./_components/FaqSection";
import { Header } from "./_components/Header";
import { HeroSlider } from "./_components/HeroSlider";
import { LeadModal } from "./_components/LeadModal";
import { LeadSection } from "./_components/LeadSection";
import MeetOurTeamSection from "./_components/MeetOurTeamSection";
import { ProjectShowcase } from "./_components/ProjectShowcase";
import { ServicesSection } from "./_components/ServicesSection";
import { ServicesMarquee } from "./_components/ServicesMarquee";
import { TestimonialsSection } from "./_components/TestimonialsSection";
import { TrustedPartners } from "./_components/TrustedPartners";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSlider />
        <ServicesMarquee />
        <TrustedPartners />
        <ProjectShowcase />
        <ServicesSection />
        <MeetOurTeamSection />
        <TestimonialsSection />
        <LeadSection />
        <FaqSection />
      </main>
      <CtaFooter />
      <LeadModal />
    </>
  );
}
