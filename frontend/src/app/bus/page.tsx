"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Bus, MapPin, Star } from "lucide-react";
import { BusForm } from "@/components/ServiceForms";
import { Container, PageHero } from "@/components/ui";
import { bdt, busCounters, busOperators } from "@/lib/content";
import { img } from "@/lib/img";
import { startCheckout } from "@/lib/checkout";

const rnd = (s: string) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; };
const hm = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const distance: Record<string, number> = { Dhaka: 0, Comilla: 100, Chattogram: 250, "Cox's Bazar": 400, Sylhet: 240, Rajshahi: 255, Khulna: 270, Barishal: 190, Rangpur: 300, Bogura: 200 };
const popular = [["Dhaka", "Cox's Bazar"], ["Dhaka", "Chattogram"], ["Dhaka", "Sylhet"], ["Dhaka", "Rajshahi"], ["Chattogram", "Cox's Bazar"], ["Dhaka", "Khulna"]];

function Body() {
  const sp = useSearchParams(); const router = useRouter();
  const [tomorrow, setTomorrow] = useState("");
  useEffect(() => { const d = new Date(); d.setDate(d.getDate() + 1); setTomorrow(d.toISOString().slice(0, 10)); }, []);
  const from = sp.get("from") ?? "Dhaka", to = sp.get("to") ?? "Cox's Bazar", date = sp.get("date") ?? tomorrow;
  const [type, setType] = useState("All"); const [slot, setSlot] = useState("All"); const [sort, setSort] = useState("dep");

  const list = useMemo(() => {
    const r = rnd(`${from}${to}${date}`);
    const km = Math.max(90, Math.abs((distance[to] ?? 200) - (distance[from] ?? 0)) || 220);
    const hours = Math.round(km / 45 * 10) / 10;
    const trips = busOperators.flatMap((o, i) => [0, 1].map((k) => {
      const dep = (6 * 60 + i * 95 + k * 11 * 60 + Math.floor(r() * 4) * 15) % (24 * 60);
      const dur = Math.round((hours + r() * 1.5) * 60);
      const base = km * (o.type === "Non-AC" ? 2.1 : o.type === "AC Economy" ? 3 : o.type === "AC Business" ? 4.2 : 5.5);
      return {
        ...o, id: `${o.name}-${k}`, dep, arr: dep + dur, dur,
        seats: 2 + Math.floor(r() * 34), total: o.type.includes("Sleeper") ? 30 : 40,
        price: Math.max(400, Math.round(base / 50) * 50),
        board: (busCounters[from] ?? ["Main counter"])[Math.floor(r() * (busCounters[from]?.length ?? 1))],
        drop: (busCounters[to] ?? ["Main counter"])[Math.floor(r() * (busCounters[to]?.length ?? 1))],
      };
    }));
    return trips;
  }, [from, to, date]);

  const shown = list
    .filter((b) => type === "All" || (type === "AC" ? b.type !== "Non-AC" : type === "Sleeper" ? b.type.includes("Sleeper") : b.type === "Non-AC"))
    .filter((b) => { const h = b.dep / 60; return slot === "All" || (slot === "Morning" ? h >= 5 && h < 12 : slot === "Afternoon" ? h >= 12 && h < 18 : h >= 18 || h < 5); })
    .sort((a, b) => (sort === "price" ? a.price - b.price : sort === "rating" ? b.rating - a.rating : a.dep - b.dep));

  const chip = (on: boolean) => `rounded-full border px-3.5 py-1.5 text-sm transition ${on ? "border-navy bg-navy text-white" : "border-slate-300 hover:border-navy"}`;
  return (
    <>
      <PageHero title="Intercity bus tickets" subtitle="Book AC and non-AC coaches across Bangladesh with seat selection and instant tickets." image={img("bus", 1400)} />
      <Container className="relative z-10 -mt-8"><BusForm key={sp.toString() + tomorrow} init={{ from, to, date: date || undefined }} /></Container>
      <Container className="py-8">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {popular.map(([f, t]) => (
            <button key={f + t} onClick={() => router.push(`/bus?${new URLSearchParams({ from: f, to: t, date })}`)} className={`${chip(f === from && t === to)} flex shrink-0 items-center gap-1.5`}>{f} <ArrowRight className="h-3.5 w-3.5" /> {t}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h2 className="text-xl font-semibold text-navy sm:text-2xl">{from} → {to}</h2><p className="text-sm text-slate-500">{date} · {shown.length} buses available</p></div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-lg border border-slate-300 px-3 text-sm"><option value="dep">Earliest departure</option><option value="price">Lowest price</option><option value="rating">Top rated</option></select>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {["All", "AC", "Sleeper", "Non-AC"].map((t) => <button key={t} onClick={() => setType(t)} className={chip(type === t)}>{t}</button>)}
          <span className="mx-1 hidden w-px bg-slate-200 sm:block" />
          {["All", "Morning", "Afternoon", "Night"].map((t) => <button key={t} onClick={() => setSlot(t)} className={chip(slot === t)}>{t === "All" ? "Any time" : t}</button>)}
        </div>
        <ul className="mt-6 space-y-3">
          {shown.map((b) => (
            <li key={b.id} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 sm:p-5 lg:grid-cols-[1.3fr_1.6fr_auto] lg:items-center">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: b.color }}><Bus className="h-5 w-5" strokeWidth={1.75} /></span>
                <span className="min-w-0"><b className="block font-semibold text-navy">{b.name}</b><span className="text-xs text-slate-500">{b.type} · {b.coach}</span>
                  <span className="mt-1 flex items-center gap-1 text-xs text-slate-600"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{b.rating.toFixed(1)}</span></span>
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <div><div className="text-lg font-semibold text-navy">{hm(b.dep)}</div><div className="flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3 w-3" />{b.board}</div></div>
                  <div className="flex flex-1 flex-col items-center text-[11px] text-slate-500"><span>{Math.floor(b.dur / 60)}h {b.dur % 60}m</span><span className="my-1 h-px w-full bg-slate-300" /><span>Non-stop</span></div>
                  <div className="text-right"><div className="text-lg font-semibold text-navy">{hm(b.arr)}{b.arr >= 1440 && <sup className="ml-0.5 text-[10px] text-brand">+1</sup>}</div><div className="flex items-center justify-end gap-1 text-xs text-slate-500"><MapPin className="h-3 w-3" />{b.drop}</div></div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">{b.amenities.map((a) => <span key={a} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] text-slate-600">{a}</span>)}</div>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 lg:flex-col lg:items-end lg:gap-1 lg:border-0 lg:pt-0">
                <div className="lg:text-right"><div className="text-xl font-semibold text-brand">{bdt(b.price)}</div><div className={`text-xs ${b.seats < 8 ? "text-red-600" : "text-slate-500"}`}>{b.seats} of {b.total} seats left</div></div>
                <button onClick={() => { startCheckout({ type: "Bus", title: `${from} → ${to}`, detail: `${b.name} · ${b.type} · ${hm(b.dep)} from ${b.board}`, date, amount: b.price, pax: 1 }); router.push("/booking"); }} className="rounded-full bg-navy px-6 py-2.5 text-sm font-medium text-white hover:bg-brand">Select seat</button>
              </div>
            </li>
          ))}
          {shown.length === 0 && <li className="rounded-2xl border border-dashed p-10 text-center text-slate-500">No buses match these filters.</li>}
        </ul>
      </Container>
    </>
  );
}
export default function BusPage() { return <Suspense><Body /></Suspense>; }
