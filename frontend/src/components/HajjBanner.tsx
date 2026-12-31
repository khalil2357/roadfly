import { ArrowRight, Landmark, Package } from "lucide-react";

export default function HajjBanner() {
  return (
    <section className="relative overflow-hidden bg-[#fbf7ee] lg:min-h-[calc((100svh-60px)/2)]">
      <div className="grid items-stretch md:grid-cols-[46%_54%] lg:min-h-[calc((100svh-60px)/2)]">
        <div className="relative z-10 px-5 py-10 sm:px-12 lg:flex lg:flex-col lg:justify-center lg:px-16 lg:py-6">
          <Landmark aria-hidden className="mx-auto h-10 w-10 text-amber-500" />
          <div className="mt-1 flex items-center justify-center gap-3">
            <span className="hidden h-px w-12 bg-amber-400 lg:block" />
            <span className="rounded-full border-2 border-amber-400 bg-amber-50 px-5 py-1 text-base font-bold sm:text-lg">Makkah & Madinah</span>
            <span className="hidden h-px w-12 bg-amber-400 lg:block" />
          </div>
          <h2 className="mt-4 text-center font-serif text-5xl font-extrabold leading-none sm:text-6xl xl:text-7xl">Hajj & Umrah</h2>
          <p className="mt-3 text-center text-lg font-semibold italic sm:text-xl">Explore our sacred journey packages</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            <a href="#" className="flex items-center gap-3 rounded-xl bg-navy px-5 py-3.5 font-bold text-white hover:bg-blue-950"><Package className="h-6 w-6" /> Hajj Packages <ArrowRight className="h-5 w-5" /></a>
            <a href="#" className="flex items-center gap-3 rounded-xl border-2 border-navy px-5 py-3.5 font-bold hover:bg-navy hover:text-white"><Landmark className="h-6 w-6" /> Umrah Packages <ArrowRight className="h-5 w-5" /></a>
          </div>
        </div>
        <div className="relative min-h-[240px] md:rounded-l-[140px] overflow-hidden">
          <img src="https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1400&q=75"             className="absolute inset-0 h-full w-full object-cover object-[50%_88%]" />
        </div>
      </div>
    </section>
  );
}
