import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ChaosSection from "@/components/ChaosSection";
import WorkflowSection from "@/components/WorkflowSection";
import TemplateGallery from "@/components/TemplateGallery";
import PrinterPartnerSection from "@/components/PrinterPartnerSection";
import TrustMetrics from "@/components/TrustMetrics";
import Footer from "@/components/Footer";

export default function MarketingHome() {
  return (
    <div className="flex flex-col min-h-screen bg-ivory text-charcoal">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ChaosSection />
        <WorkflowSection />
        <TemplateGallery />
        <PrinterPartnerSection />
        <TrustMetrics />
      </main>
      <Footer />
    </div>
  );
}
