"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, MapPin, Search } from "lucide-react";
import { airports, getAirport } from "@/lib/data";

export default function AirportSelect({ label, value, onChange, exclude }: {
  label: string; value: string; onChange: (code: string) => void; exclude?: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const sel = getAirport(value);

  useEffect(() => {
    const h = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const list = airports.filter((a) => a.code !== exclude &&
    `${a.city} ${a.code} ${a.name} ${a.country}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => { setOpen(!open); setQ(""); }}
        className="flex h-[54px] w-full items-center gap-3 rounded-lg border border-slate-300 bg-white px-4 text-left hover:border-brand">
        <MapPin className="h-5 w-5 shrink-0" />
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-xs font-medium">{label}</span>
          <span className="block truncate text-[15px] font-bold">{sel ? `${sel.city} (${sel.code})` : "Select city"}</span>
        </span>
        <ChevronDown className="h-4 w-4 shrink-0" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-30 mt-1 w-full min-w-[280px] rounded-xl border border-slate-200 bg-white p-2 shadow-2xl">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3">
            <Search className="h-4 w-4 text-slate-400" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search city or airport"
              className="h-10 w-full bg-transparent text-sm outline-none" />
          </div>
          <ul className="mt-2 max-h-64 overflow-y-auto">
            {list.map((a) => (
              <li key={a.code}>
                <button type="button" onClick={() => { onChange(a.code); setOpen(false); }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-sky-50">
                  <span><span className="block text-sm font-bold">{a.city}, {a.country}</span>
                    <span className="block text-xs text-slate-500">{a.name}</span></span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold">{a.code}</span>
                </button>
              </li>
            ))}
            {list.length === 0 && <li className="px-3 py-4 text-center text-sm text-slate-500">No airports found</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
