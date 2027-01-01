"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Search, Users } from "lucide-react";
import { bdCities, hotels } from "@/lib/content";

const box = "flex h-[54px] min-w-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 hover:border-brand focus-within:border-brand sm:gap-3 sm:px-4";
const lab = "block text-xs font-medium";
const inp = "w-full bg-transparent text-[15px] font-semibold outline-none";
const isoPlus = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

const Shell = ({ children, onSubmit, cta }: { children: React.ReactNode; onSubmit: (e: React.FormEvent) => void; cta: string }) => (
  <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200/70 bg-white p-3 sm:p-4 lg:rounded-tl-none">
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
      {children}
      <button className="col-span-2 flex h-[54px] items-center justify-center gap-2 rounded-lg bg-brand px-6 font-semibold text-white hover:bg-blue-700 lg:col-span-1"><Search className="h-5 w-5" /> {cta}</button>
    </div>
  </form>
);

export function HotelForm({ init }: { init?: { city?: string; in?: string; out?: string; guests?: number } }) {
  const router = useRouter();
  const cities = Array.from(new Set(hotels.map((h) => h.city)));
  const [city, setCity] = useState(init?.city ?? "Cox's Bazar");
  const [cin, setCin] = useState(init?.in ?? isoPlus(7)); const [cout, setCout] = useState(init?.out ?? isoPlus(9)); const [g, setG] = useState(init?.guests ?? 2);
  return (
    <Shell cta="Search Hotels" onSubmit={(e) => { e.preventDefault(); router.push(`/hotels?${new URLSearchParams({ city, in: cin, out: cout, guests: String(g) })}`); }}>
      <label className={`${box} col-span-2 lg:col-span-1`}><Search className="hidden h-5 w-5 shrink-0 sm:block" /><span className="min-w-0 flex-1 leading-tight"><span className={lab}>City / Destination</span>
        <select value={city} onChange={(e) => setCity(e.target.value)} className={inp}>{cities.map((c) => <option key={c}>{c}</option>)}</select></span></label>
      <label className={box}><CalendarDays className="hidden h-5 w-5 shrink-0 sm:block" /><span className="min-w-0 flex-1 leading-tight"><span className={lab}>Check-in</span><input type="date" value={cin} min={isoPlus(0)} onChange={(e) => setCin(e.target.value)} className={inp} /></span></label>
      <label className={box}><CalendarDays className="hidden h-5 w-5 shrink-0 sm:block" /><span className="min-w-0 flex-1 leading-tight"><span className={lab}>Check-out</span><input type="date" value={cout} min={cin} onChange={(e) => setCout(e.target.value)} className={inp} /></span></label>
      <label className={`${box} col-span-2 lg:col-span-1`}><Users className="h-5 w-5 shrink-0" /><span className="min-w-0 flex-1 leading-tight"><span className={lab}>Guests</span>
        <select value={g} onChange={(e) => setG(Number(e.target.value))} className={inp}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} guest{n > 1 ? "s" : ""}</option>)}</select></span></label>
    </Shell>
  );
}

export function BusForm({ init }: { init?: { from?: string; to?: string; date?: string } }) {
  const router = useRouter();
  const [from, setFrom] = useState(init?.from ?? "Dhaka"); const [to, setTo] = useState(init?.to ?? "Sylhet"); const [date, setDate] = useState(init?.date ?? isoPlus(3));
  return (
    <Shell cta="Search Buses" onSubmit={(e) => { e.preventDefault(); if (from === to) return; router.push(`/bus?${new URLSearchParams({ from, to, date })}`); }}>
      <label className={`${box} lg:col-span-1`}><span className="min-w-0 flex-1 leading-tight"><span className={lab}>From</span><select value={from} onChange={(e) => setFrom(e.target.value)} className={inp}>{bdCities.map((c) => <option key={c}>{c}</option>)}</select></span></label>
      <label className={box}><span className="min-w-0 flex-1 leading-tight"><span className={lab}>To</span><select value={to} onChange={(e) => setTo(e.target.value)} className={inp}>{bdCities.filter((c) => c !== from).map((c) => <option key={c}>{c}</option>)}</select></span></label>
      <label className={`${box} col-span-2`}><CalendarDays className="h-5 w-5 shrink-0" /><span className="min-w-0 flex-1 leading-tight"><span className={lab}>Journey date</span><input type="date" value={date} min={isoPlus(0)} onChange={(e) => setDate(e.target.value)} className={inp} /></span></label>
    </Shell>
  );
}
