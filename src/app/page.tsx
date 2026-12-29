import LogoRevealIntro from "@/components/LogoRevealIntro";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TickerStrip from "@/components/TickerStrip";
import SixMoods from "@/components/SixMoods";
import TryTheLook from "@/components/TryTheLook";
import PickACut from "@/components/PickACut";
import TheRack from "@/components/TheRack";
import AtelierFilm from "@/components/AtelierFilm";
import AtelierReels from "@/components/AtelierReels";
import GroomCollection from "@/components/GroomCollection";
import OurCraftSection from "@/components/OurCraftSection";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import FreightScrollShowcase from "@/components/FreightScrollShowcase";
import Footer from "@/components/Footer";
import DrawersAndModals from "@/components/DrawersAndModals";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-white text-[#161412]">
      <LogoRevealIntro />
      <Navbar />
      <Hero />
      <TickerStrip />
      <SixMoods />
      <TryTheLook />
      <PickACut />
      <TheRack />
      <AtelierFilm />
      <AtelierReels />
      <GroomCollection />
      <OurCraftSection />
      <GoogleReviewsSection />
      <FreightScrollShowcase />
      <Footer />
      <DrawersAndModals />
    </main>
  );
}
