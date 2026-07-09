import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ChaosSection from "@/components/ChaosSection";
import WorkflowSection from "@/components/WorkflowSection";
import TemplateGallery from "@/components/TemplateGallery";
import PrinterPartnerSection from "@/components/PrinterPartnerSection";
import TrustMetrics from "@/components/TrustMetrics";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-ivory text-charcoal">
      {/* 1. Header Navbar */}
      <Navbar />

      {/* Main Layout Content */}
      <main className="flex-1">
        {/* 2. Hero Section (Chaos-to-Clarity) */}
        <Hero />

        {/* 3. Real Chaos Section (5 Problem Cards) */}
        <ChaosSection />

        {/* 4. Workflow Section (Interactive Mockup Walkthrough) */}
        <WorkflowSection />

        {/* 5. Template Gallery (Indian Wedding Invitation Carousel) */}
        <TemplateGallery />

        {/* 6. Partner Printers Section (Laptop Dashboard & smartphone mockup) */}
        <PrinterPartnerSection />

        {/* 7. Trust Metrics Strip */}
        <TrustMetrics />
      </main>

      {/* 8. Full-Width Footer */}
      <Footer />
    </div>
  );
}
