import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MenuSection from "@/components/MenuSection";
import KidsSection from "@/components/KidsSection";
import SpacesSection from "@/components/SpacesSection";
import ReviewsSection from "@/components/ReviewsSection";
import PromoSection from "@/components/PromoSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <KidsSection />
      <SpacesSection />
      <ReviewsSection />
      <PromoSection />
      <LocationSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
