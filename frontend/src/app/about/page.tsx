import Link from "next/link";
import { Award, HeartHandshake, ShieldCheck, Headphones } from "lucide-react";
import { btnPrimary, Container, PageHero } from "@/components/ui";
import { img } from "@/lib/img";

export const metadata = { title: "About Us" };

export default function About() {
  const stats = [["500K+", "Happy travellers"], ["120+", "Destinations"], ["50+", "Airline partners"], ["24/7", "Customer support"]];
  const values = [[ShieldCheck, "Trusted & secure", "Licensed travel agency with secure payments and transparent pricing."], [HeartHandshake, "Customer first", "Real people ready to help before, during and after your trip."], [Award, "Best value", "Exclusive fares and package deals negotiated directly with partners."], [Headphones, "Always available", "Round-the-clock support in Bangla and English."]] as const;
  return (
    <>
      <PageHero title="About RoadFly" subtitle="RoadFly is a brand of Asad Group of Industries, built to make travel from Bangladesh simple, affordable and reliable." image={img("team", 1400)} />
      <Container className="py-14">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div><h2 className="text-3xl font-extrabold">Connecting Bangladesh to the world</h2><p className="mt-4 leading-relaxed text-slate-600">From flights and hotels to visas, eSIMs and Hajj & Umrah packages, RoadFly brings every step of your journey into one easy platform. We combine local expertise with modern technology so you can plan, compare and book with confidence.</p><p className="mt-3 leading-relaxed text-slate-600">Our mission is to make every journey start with a smile: fair prices, clear policies and a support team that picks up the phone.</p><Link href="/contact" className={`${btnPrimary} mt-6`}>Talk to our team</Link></div>
          <img src={img("family", 900)} alt="Travellers" className="h-72 w-full rounded-2xl object-cover sm:h-96" />
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([n, l]) => <div key={l} className="rounded-2xl bg-sky-50 p-6 text-center"><div className="text-3xl font-extrabold text-brand">{n}</div><div className="text-sm font-semibold text-slate-600">{l}</div></div>)}</div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{values.map(([I, t, d]) => <div key={t} className="rounded-2xl border border-slate-200 p-5"><I className="h-8 w-8 text-brand" /><b className="mt-3 block">{t}</b><p className="mt-1 text-sm text-slate-600">{d}</p></div>)}</div>
      </Container>
    </>
  );
}
