import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import RoomSection from "@/components/home/RoomSection";
import AmenitiesSection from "@/components/home/AmenitiesSection";
import ExperiencesSection from "@/components/home/ExperiencesSection";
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
      </main>
    </div>
  );
}