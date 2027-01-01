"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftRight, CalendarDays, Car, ChevronDown, Minus, Plus, Search, User, Users } from "lucide-react";
import AirportSelect from "./AirportSelect";
import { classes } from "@/lib/data";

const trips = [["oneway", "One Way"], ["round", "Round Trip"], ["multi", "Multi City"]] as const;

export type Init = { from?: string; to?: string; date?: string; ret?: string; trip?: string; pax?: number; cls?: string };

export default function SearchForm({ init = {} }: { init?: Init }) {
  const router = useRouter();
  const [trip, setTrip] = useState(init.trip ?? "oneway");
  const [from, setFrom] = useState(init.from ?? "DAC");
  const [to, setTo] = useState(init.to ?? "CAN");
  const [date, setDate] = useState(init.date ?? "");
  const [ret, setRet] = useState(init.ret ?? "");
  const [pax, setPax] = useState(init.pax ?? 1);
  const [cls, setCls] = useState(init.cls ?? "Economy");
  const [paxOpen, setPaxOpen] = useState(false);
  const [err, setErr] = useState("");
  const [minDate, setMinDate] = useState("");
  useEffect(() => setMinDate(new Date().toISOString().slice(0, 10)), []);
  const paxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => { if (!paxRef.current?.contains(e.target as Node)) setPaxOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (from === to) return setErr("From and To must be different.");
    if (!date) return setErr("Please select a departure date.");
    if (trip === "round" && !ret) return setErr("Please select a return date.");
    setErr("");
    const p = new URLSearchParams({ from, to, date, trip, pax: String(pax), cls });
    if (trip === "round") p.set("ret", ret);
    router.push(`/flights?${p}`);
  };

  const dateBox = "flex h-[54px] min-w-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 sm:gap-3 sm:px-4 hover:border-brand focus-within:border-brand";

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200/70 bg-white p-3 sm:p-4 lg:rounded-tl-none">
      <div className="flex flex-wrap gap-x-6 gap-y-2 px-1 pb-3 text-sm font-semibold">
        {trips.map(([v, l]) => (
          <label key={v} className="flex cursor-pointer items-center gap-2">
            <input type="radio" name="trip" checked={trip === v} onChange={() => setTrip(v)} className="sr-only" />
            <span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${trip === v ? "border-brand" : "border-slate-400"}`}>
              {trip === v && <span className="h-2.5 w-2.5 rounded-full bg-brand" />}
            </span>{l}
          </label>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-[1.15fr_auto_1.15fr_1fr_1fr_1.1fr_auto]">
        <div className="relative col-span-2 grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:contents">
        <AirportSelect label="From" value={from} onChange={setFrom} exclude={to} />
        <button type="button" aria-label="Swap" onClick={() => { setFrom(to); setTo(from); }}
          className="absolute right-12 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-brand hover:bg-sky-200 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 lg:static lg:h-10 lg:w-10 lg:translate-x-0 lg:translate-y-0 lg:border-0 lg:shadow-none">
          <ArrowLeftRight className="h-5 w-5 rotate-90 sm:rotate-0" />
        </button>
        <AirportSelect label="To" value={to} onChange={setTo} exclude={from} />
        </div>

        <label className={dateBox}>
          <CalendarDays className="hidden h-5 w-5 shrink-0 sm:block" />
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-xs font-medium">Departure</span>
            <input type="date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)}
              className={`w-full bg-transparent text-[15px] outline-none ${date ? "font-semibold" : "text-slate-500"}`} />
          </span>
        </label>
        <label className={`${dateBox} ${trip !== "round" ? "opacity-50" : ""}`}>
          <CalendarDays className="hidden h-5 w-5 shrink-0 sm:block" />
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-xs font-medium">Return</span>
            <input type="date" min={date || minDate} value={ret} disabled={trip !== "round"} onChange={(e) => setRet(e.target.value)}
              className={`w-full bg-transparent text-[15px] outline-none ${ret ? "font-semibold" : "text-slate-500"}`} />
          </span>
        </label>

        <div ref={paxRef} className="relative col-span-2 sm:col-span-1">
          <button type="button" onClick={() => setPaxOpen(!paxOpen)}
            className="flex h-[54px] w-full items-center gap-3 rounded-lg border border-slate-300 bg-white px-4 text-left hover:border-brand">
            <User className="h-5 w-5 shrink-0" />
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-xs font-medium">Travellers & Class</span>
              <span className="block truncate text-[15px] font-semibold">{pax} Traveller{pax > 1 ? "s" : ""}, {cls}</span>
            </span>
            <ChevronDown className="h-4 w-4 shrink-0" />
          </button>
          {paxOpen && (
            <div className="absolute right-0 top-full z-30 mt-1 w-full min-w-[260px] rounded-xl border border-slate-200 bg-white p-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Travellers</span>
                <span className="flex items-center gap-3">
                  <button type="button" aria-label="Fewer" onClick={() => setPax(Math.max(1, pax - 1))} className="grid h-8 w-8 place-items-center rounded-full border border-slate-300 hover:border-brand"><Minus className="h-4 w-4" /></button>
                  <b className="w-4 text-center">{pax}</b>
                  <button type="button" aria-label="More" onClick={() => setPax(Math.min(9, pax + 1))} className="grid h-8 w-8 place-items-center rounded-full border border-slate-300 hover:border-brand"><Plus className="h-4 w-4" /></button>
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {classes.map((c) => (
                  <button type="button" key={c} onClick={() => setCls(c)}
                    className={`rounded-lg border px-2 py-2 text-xs font-semibold ${cls === c ? "border-brand bg-sky-50 text-brand" : "border-slate-300"}`}>{c}</button>
                ))}
              </div>
              <button type="button" onClick={() => setPaxOpen(false)} className="mt-4 w-full rounded-lg bg-navy py-2 text-sm font-semibold text-white">Done</button>
            </div>
          )}
        </div>

        <button type="submit" className="flex h-[54px] items-center justify-center gap-2 rounded-lg bg-brand px-6 font-semibold text-white hover:bg-blue-700 col-span-2 sm:col-span-1">
          <Search className="h-5 w-5" /> Search Flights
        </button>
      </div>

      {err && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600">{err}</p>}

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-slate-200 pt-3 text-sm font-semibold text-brand">
        <a href="#" className="flex items-center gap-2">Airport Pickup & Drop</a>
        <span className="hidden h-5 w-px bg-brand/60 sm:block" />
        <a href="#" className="flex items-center gap-2"><Users className="h-5 w-5" /> Meet & Greet</a>
      </div>
    </form>
  );
}
