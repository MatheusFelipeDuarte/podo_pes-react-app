import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ClinicFeatures from "@/components/ClinicFeatures";
import AboutDayaneSection from "@/components/AboutDayaneSection";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import Testimonials from "@/components/Testimonials";
import FaqSection from "@/components/FaqSection";
import LocationSection from "@/components/LocationSection";
import FinalCtaSection from "@/components/FinalCtaSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-white">
      <Header />
      <main id="main" className="flex-grow">
        <Hero />
        <Services />
        <ClinicFeatures />
        <AboutDayaneSection />
        <BeforeAfterGallery />
        <Testimonials />
        <FaqSection />
        <LocationSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
