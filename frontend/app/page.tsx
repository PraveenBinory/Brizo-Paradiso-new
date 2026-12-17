import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
export default function Home() {
  return (
    <div className="relative">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
      </main>
    </div>
  );
}