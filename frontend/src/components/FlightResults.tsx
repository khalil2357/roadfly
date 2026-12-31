"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Plane } from "lucide-react";
import SearchForm from "./SearchForm";
import { getAirport, searchFlights } from "@/lib/data";

const slots = [["any", "Any time"], ["morning", "Morning 05–12"], ["afternoon", "Afternoon 12–17"], ["evening", "Evening 17–21"], ["night", "Night 21–05"]] as const;
const slotOf = (m: number) => { const h = m / 60; return h >= 5 && h < 12 ? "morning" : h >= 12 && h < 17 ? "afternoon" : h >= 17 && h < 21 ? "evening" : "night"; };
const dur = (m: number) => `${Math.floor(m / 60)}h ${m % 60}m`;

export default function FlightResults() {
  const sp = useSearchParams();
  const from = sp.get("from") ?? "DAC", to = sp.get("to") ?? "CAN", date = sp.get("date") ?? "";
  const cls = sp.get("cls") ?? "Economy", pax = Number(sp.get("pax") ?? 1);
  const [slot, setSlot] = useState("any");
  const [stops, setStops] = useState("any");
  const [sort, setSort] = useState("price");

  const all = useMemo(() => searchFlights(from, to, date, cls, pax), [from, to, date, cls, pax]);
  const list = all
    .filter((f) => (slot === "any" || slotOf(f.depMin) === slot) && (stops === "any" || (stops === "2" ? f.stops >= 2 : f.stops === Number(stops))))
    .sort((a, b) => sort === "price" ? a.price - b.price : sort === "dur" ? a.durMin - b.durMin : a.depMin - b.depMin);

  const A = getAirport(from), B = getAirport(to);
  const pretty = date ? new Date(date + "T00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "";

  return (
    <>
      <div className="bg-gradient-to-b from-sky-200 to-sky-50 px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-[1440px]">
          <SearchForm key={sp.toString()} init={{ from, to, date, ret: sp.get("ret") ?? "", trip: sp.get("trip") ?? "oneway", pax, cls }} />
        </div>
      </div>
      <div className="mx-auto w-full max-w-[1100px] px-4 py-8 sm:px-6">
        <h1 className="flex flex-wrap items-center gap-2 text-xl font-extrabold sm:text-2xl">
          {A?.city} <ArrowRight className="h-5 w-5" /> {B?.city}
          <span className="text-sm font-semibold text-slate-500">· {pretty} · {pax} traveller{pax > 1 ? "s" : ""} · {cls}</span>
        </h1>

        <div className="mt-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-3">
          {[
            ["Departure time", slot, setSlot, slots.map(([v, l]) => [v, l])],
            ["Stops", stops, setStops, [["any", "Any"], ["0", "Non-stop"], ["1", "1 stop"], ["2", "2+ stops"]]],
            ["Sort by", sort, setSort, [["price", "Cheapest"], ["dur", "Fastest"], ["dep", "Earliest"]]],
          ].map(([label, val, set, opts]) => (
            <label key={label as string} className="text-xs font-semibold text-slate-500">
              {label as string}
              <select value={val as string} onChange={(e) => (set as (v: string) => void)(e.target.value)}
                className="mt-1 block h-10 w-full rounded-lg border border-slate-300 bg-white px-2 text-sm font-bold text-navy">
                {(opts as string[][]).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
          ))}
        </div>

        <p className="mt-4 text-sm font-semibold text-slate-500">{list.length} flights found</p>
        <ul className="mt-2 space-y-3">
          {list.map((f) => (
            <li key={f.id} className="grid items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md sm:grid-cols-[1.2fr_2.2fr_auto]">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full text-white" style={{ background: f.color }}><Plane className="h-5 w-5" /></span>
                <span><b className="block text-sm">{f.airline}</b><span className="text-xs text-slate-500">{f.no} · {cls}</span></span>
              </div>
              <div className="flex items-center justify-between gap-3 text-center">
                <span><b className="block text-xl">{f.dep}</b><span className="text-xs font-semibold text-slate-500">{from}</span></span>
                <span className="flex-1 text-xs text-slate-500">
                  {dur(f.durMin)}<span className="my-1 block h-px bg-slate-300" />{f.stops === 0 ? "Non-stop" : `${f.stops} stop${f.stops > 1 ? "s" : ""}`}
                </span>
                <span><b className="block text-xl">{f.arr}</b><span className="text-xs font-semibold text-slate-500">{to}</span></span>
              </div>
              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-1">
                <b className="text-xl text-brand">৳ {f.price.toLocaleString("en-US")}</b>
                <button className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-blue-700">Select</button>
              </div>
            </li>
          ))}
          {list.length === 0 && <li className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">No flights match these filters.</li>}
        </ul>
      </div>
    </>
  );
}
