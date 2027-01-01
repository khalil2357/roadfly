import Hero from "@/components/Hero";
import HajjBanner from "@/components/HajjBanner";
import Destinations from "@/components/Destinations";
import HomeSections from "@/components/HomeSections";
import PinnedStack from "@/components/PinnedStack";

export default function Home() {
  return (
    <main className="-mt-[60px]">
      <PinnedStack offset={0}>
        <Hero />
        <HajjBanner />
      </PinnedStack>
      <div className="relative z-10 bg-white ">
        <Destinations />
        <HomeSections />
      </div>
    </main>
  );
}
