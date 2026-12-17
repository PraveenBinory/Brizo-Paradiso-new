import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";

export default function Home() {
  return (
    <div className="relative">
      <Navbar />

      <main>
        <HeroSection />
      </main>
    </div>
  );
}