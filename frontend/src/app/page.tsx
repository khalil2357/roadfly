import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HajjBanner from "@/components/HajjBanner";
import Destinations from "@/components/Destinations";
import Footer from "@/components/Footer";
import PinnedStack from "@/components/PinnedStack";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PinnedStack>
          <Hero />
          <HajjBanner />
        </PinnedStack>
        <div className="relative z-10 bg-white shadow-[0_-12px_30px_rgba(11,31,92,0.15)]">
          <Destinations />
        </div>
      </main>
      <div className="relative z-10"><Footer /></div>
    </>
  );
}
