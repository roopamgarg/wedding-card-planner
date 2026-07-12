import Hero from "@/components/Hero";
import ChaosSection from "@/components/ChaosSection";
import WorkflowSection from "@/components/WorkflowSection";
import TemplateGallery from "@/components/TemplateGallery";
import PrinterPartnerSection from "@/components/PrinterPartnerSection";
import TrustMetrics from "@/components/TrustMetrics";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <ChaosSection />
      <WorkflowSection />
      <TemplateGallery />
      <PrinterPartnerSection />
      <TrustMetrics />
    </>
  );
}
