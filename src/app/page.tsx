import HeroSlider from "@/components/HeroSlider";
import TrustBar from "@/components/TrustBar";
import ProductsSection from "@/components/ProductsSection";
import SplitBanners from "@/components/SplitBanners";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import TestimonialsSection from "@/components/TestimonialsSection"; // Le nouveau composant de captures WhatsApp
import TestimonialsCards from "@/components/TestimonialsCards";

export default function Home() {
  return (
    <>
      <HeroSlider />
      
      <ProductsSection />
      <SplitBanners />
      <TestimonialsSection />
      <TrustBar />
       {/* Affichage de la section de captures WhatsApp */}
      <TestimonialsCards /> 
      <CtaSection />
      <FaqSection />
    </>
  );
}