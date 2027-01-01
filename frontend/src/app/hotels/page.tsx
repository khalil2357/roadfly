"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import HotelCard from "@/components/HotelCard";
import { HotelForm } from "@/components/ServiceForms";
import { Container, PageHero } from "@/components/ui";
import { hotels } from "@/lib/content";
import { img } from "@/lib/img";

function Body() {
  const sp = useSearchParams();
  const city = sp.get("city"); const cin = sp.get("in"); const cout = sp.get("out");
  const [stars, setStars] = useState(0); const [sort, setSort] = useState("rec"); const [max, setMax] = useState(60000);
  const nights = cin && cout ? Math.max(1, Math.round((+new Date(cout) - +new Date(cin)) / 864e5)) : 1;
  const list = hotels.filter((h) => (!city || h.city === city) && h.stars >= stars && h.price <= max).sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : b.rating - a.rating);
  return (
    <>
      <PageHero title={city ? `Hotels in ${city}` : "Find your perfect stay"} subtitle="Handpicked hotels and resorts in Bangladesh and across Asia, with free cancellation on most rooms." image={img("hotel2", 1400)} />
      <Container className="relative z-10 -mt-8"><HotelForm key={sp.toString()} init={{ city: city ?? undefined, in: cin ?? undefined, out: cout ?? undefined, guests: Number(sp.get("guests") ?? 2) }} /></Container>
      <Container className="grid gap-6 py-10 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit space-y-5 rounded-2xl border border-slate-200 bg-white p-5">
          <div><h3 className="mb-2 text-sm font-extrabold">Star rating</h3>{[0, 3, 4, 5].map((s) => <label key={s} className="flex cursor-pointer items-center gap-2 py-1 text-sm"><input type="radio" name="st" checked={stars === s} onChange={() => setStars(s)} className="accent-[#0b63e5]" />{s === 0 ? "All" : `${s}★ & up`}</label>)}</div>
          <div><h3 className="mb-2 text-sm font-extrabold">Max price / night</h3><input type="range" min={5000} max={60000} step={1000} value={max} onChange={(e) => setMax(+e.target.value)} className="w-full accent-[#0b63e5]" /><div className="text-sm font-bold">৳ {max.toLocaleString()}</div></div>
        </aside>
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold text-slate-500">{list.length} properties found</p>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-lg border border-slate-300 px-3 text-sm font-bold"><option value="rec">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
          <div className="space-y-4">{list.map((h) => <HotelCard key={h.id} h={h} nights={nights} />)}{list.length === 0 && <p className="rounded-xl border border-dashed p-10 text-center text-slate-500">No hotels match your filters.</p>}</div>
        </div>
      </Container>
    </>
  );
}
export default function HotelsPage() { return <Suspense><Body /></Suspense>; }
