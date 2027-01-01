"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Info, Plane } from "lucide-react";
import SearchForm from "./SearchForm";
import { Container, PageHero, SectionTitle } from "./ui";
import { bdt } from "@/lib/content";
import { img } from "@/lib/img";
import { fetchFlights, Flight, getAirport } from "@/lib/data";

const slots = [["any", "Any time"], ["morning", "Morning 05–12"], ["afternoon", "Afternoon 12–17"], ["evening", "Evening 17–21"], ["night", "Night 21–05"]];
const slotOf = (m: number) => { const h = m / 60; return h >= 5 && h < 12 ? "morning" : h >= 12 && h < 17 ? "afternoon" : h >= 17 && h < 21 ? "evening" : "night"; };
const dur = (m: number) => `${Math.floor(m / 60)}h ${m % 60}m`;
const routes = [["DAC", "DXB", "dubai"], ["DAC", "BKK", "thailand"], ["DAC", "KUL", "malaysia"], ["DAC", "IST", "turkey"], ["DAC", "SIN", "singapore"], ["DAC", "JED", "kaaba"], ["DAC", "CGP", "beach"], ["DAC", "CXB", "pool"]] as const;

export default function FlightResults() {
  const sp = useSearchParams();
  const router = useRouter();
  const has = sp.has("from") && sp.has("to") && sp.has("date");
  const from = sp.get("from") ?? "DAC", to = sp.get("to") ?? "DXB", date = sp.get("date") ?? "";
  const cls = sp.get("cls") ?? "Economy", pax = Number(sp.get("pax") ?? 1), ret = sp.get("ret") ?? "";
  const [slot, setSlot] = useState("any"); const [stops, setStops] = useState("any"); const [sort, setSort] = useState("price"); const [airline, setAirline] = useState("any");
  const [all, setAll] = useState<Flight[] | null>(null); const [source, setSource] = useState<"live" | "demo">("demo");

  useEffect(() => {
    if (!has) return;
    let off = false;
    setAll(null);
    fetchFlights({ from, to, date, ret, cls, pax }).then((r) => { if (!off) { setAll(r.flights); setSource(r.source); } });
    return () => { off = true; };
  }, [has, from, to, date, ret, cls, pax]);

  const airlines = useMemo(() => Array.from(new Set((all ?? []).map((f) => f.airline))), [all]);
  const list = (all ?? [])
    .filter((f) => (slot === "any" || slotOf(f.depMin) === slot) && (airline === "any" || f.airline === airline) && (stops === "any" || (stops === "2" ? f.stops >= 2 : f.stops === Number(stops))))
    .sort((a, b) => (sort === "price" ? a.price - b.price : sort === "dur" ? a.durMin - b.durMin : a.depMin - b.depMin));

  const choose = (f: Flight) => {
    sessionStorage.setItem("rf_flight", JSON.stringify({ ...f, date, cls, pax, ret }));
    router.push("/booking");
  };

  if (!has) {
    return (
      <>
        <PageHero title="Find the best flight deals" subtitle="Compare airlines and book domestic and international flights from Bangladesh." image={img("sky", 1400)} />
        <Container className="-mt-8 relative z-10"><SearchForm /></Container>
        <Container className="py-12">
          <SectionTitle title="Popular routes from Dhaka" sub="Tap a route to see the cheapest fares." />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {routes.map(([f, t, k]) => {
              const a = getAirport(t)!;
              const d = new Date(); d.setDate(d.getDate() + 21);
              return (
                <Link key={t} href={`/flights?from=${f}&to=${t}&date=${d.toISOString().slice(0, 10)}&trip=oneway&pax=1&cls=Economy`} className="group relative block h-40 overflow-hidden rounded-2xl shadow-md sm:h-48">
                  <img src={img(k, 600)} alt={a.city} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10 text-white"><b className="block text-lg">Dhaka → {a.city}</b><span className="text-xs">One way · from search</span></div>
                </Link>
              );
            })}
          </div>
        </Container>
      </>
    );
  }

  const A = getAirport(from), B = getAirport(to);
  const pretty = date ? new Date(date + "T00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "";
  return (
    <>
      <div className="bg-gradient-to-b from-sky-200 to-sky-50 px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-[1440px]"><SearchForm key={sp.toString()} init={{ from, to, date, ret, trip: sp.get("trip") ?? "oneway", pax, cls }} /></div>
      </div>
      <Container className="py-8">
        <h1 className="flex flex-wrap items-center gap-2 text-xl font-extrabold sm:text-2xl">
          {A?.city} <ArrowRight className="h-5 w-5" /> {B?.city}
          <span className="text-sm font-semibold text-slate-500">· {pretty} · {pax} traveller{pax > 1 ? "s" : ""} · {cls}</span>
        </h1>
        {all && source === "demo" && (
          <p className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800"><Info className="mt-0.5 h-4 w-4 shrink-0" />Showing sample fares. Live fares appear once the Amadeus API keys are added to the site settings.</p>
        )}
        {all && source === "live" && <p className="mt-3 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-800">Live fares from Amadeus.</p>}

        <div className="mt-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-2 lg:grid-cols-4">
          {([["Departure time", slot, setSlot, slots], ["Stops", stops, setStops, [["any", "Any"], ["0", "Non-stop"], ["1", "1 stop"], ["2", "2+ stops"]]],
            ["Airline", airline, setAirline, [["any", "All airlines"], ...airlines.map((a) => [a, a])]], ["Sort by", sort, setSort, [["price", "Cheapest"], ["dur", "Fastest"], ["dep", "Earliest"]]]] as [string, string, (v: string) => void, string[][]][]).map(([label, val, set, opts]) => (
            <label key={label} className="text-xs font-semibold text-slate-500">{label}
              <select value={val} onChange={(e) => set(e.target.value)} className="mt-1 block h-10 w-full rounded-lg border border-slate-300 bg-white px-2 text-sm font-bold text-navy">
                {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
          ))}
        </div>

        {all === null ? (
          <ul className="mt-6 space-y-3">{[0, 1, 2, 3].map((i) => <li key={i} className="h-24 animate-pulse rounded-xl bg-slate-100" />)}</ul>
        ) : (
          <>
            <p className="mt-4 text-sm font-semibold text-slate-500">{list.length} flights found</p>
            <ul className="mt-2 space-y-3">
              {list.map((f) => (
                <li key={f.id} className="grid items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-300 sm:grid-cols-[1.2fr_2.2fr_auto]">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white" style={{ background: f.color }}><Plane className="h-5 w-5" /></span>
                    <span><b className="block text-sm">{f.airline}</b><span className="text-xs text-slate-500">{f.no} · {cls}</span></span>
                  </div>
                  <div className="flex items-center justify-between gap-3 text-center">
                    <span><b className="block text-xl">{f.dep}</b><span className="text-xs font-semibold text-slate-500">{from}</span></span>
                    <span className="flex-1 text-xs text-slate-500">{dur(f.durMin)}<span className="my-1 block h-px bg-slate-300" />{f.stops === 0 ? "Non-stop" : `${f.stops} stop${f.stops > 1 ? "s" : ""}`}</span>
                    <span><b className="block text-xl">{f.arr}</b><span className="text-xs font-semibold text-slate-500">{to}</span></span>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-1">
                    <b className="text-xl text-brand">{f.currency && f.currency !== "BDT" ? `${f.currency} ${f.price.toLocaleString("en-US")}` : bdt(f.price)}</b>
                    <button onClick={() => choose(f)} className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-blue-700">Select</button>
                  </div>
                </li>
              ))}
              {list.length === 0 && <li className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">No flights match these filters.</li>}
            </ul>
          </>
        )}
      </Container>
    </>
  );
}
