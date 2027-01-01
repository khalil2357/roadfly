import Link from "next/link";

export default function HajjBanner() {
  return (
    <section className="relative overflow-hidden bg-[#fbf7ee] lg:min-h-[calc((100svh-60px)/2)]">
      <div className="grid items-stretch md:grid-cols-[46%_54%] lg:min-h-[calc((100svh-60px)/2)]">
        <div className="relative z-10 px-5 py-10 sm:px-12 lg:flex lg:flex-col lg:justify-center lg:px-16 lg:py-6">
          <div className="mt-1 flex items-center justify-center gap-3">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">Makkah & Madinah</span>
          </div>
          <h2 className="mt-4 text-center font-serif text-5xl font-semibold leading-none sm:text-6xl xl:text-7xl">Hajj & Umrah</h2>
          <p className="mt-3 text-center text-base text-slate-600 sm:text-lg">Explore our sacred journey packages</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            <Link href="/hajj-umrah" className="flex items-center gap-3 rounded-full bg-navy px-7 py-3 font-semibold text-white hover:bg-brand">Hajj Packages</Link>
            <Link href="/hajj-umrah" className="flex items-center gap-3 rounded-full border border-navy/30 px-7 py-3 font-semibold hover:bg-navy hover:text-white">Umrah Packages</Link>
          </div>
        </div>
        <div className="relative min-h-[240px] md:rounded-l-[48px] overflow-hidden">
          <img src="https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1400&q=75"             className="absolute inset-0 h-full w-full object-cover object-[50%_88%]" />
        </div>
      </div>
    </section>
  );
}
