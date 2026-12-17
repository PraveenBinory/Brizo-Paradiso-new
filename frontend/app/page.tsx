import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import RoomSection from "@/components/home/RoomSection";
import AmenitiesSection from "@/components/home/AmenitiesSection";
import ExperiencesSection from "@/components/home/ExperiencesSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import GallerySection from "@/components/home/GallerySection";
import ContactSection from "@/components/shared/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="relative">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <RoomSection />
        <AmenitiesSection />
        <ExperiencesSection />
        <StatsSection />
         <TestimonialsSection />
        <GallerySection />
        <ContactSection />
        
      </main>
      <Footer />
    </div>
  );
}
