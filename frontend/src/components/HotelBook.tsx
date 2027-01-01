"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { btnPrimary, Field, inputCls } from "./ui";
import { bdt, Hotel } from "@/lib/content";
import { startCheckout } from "@/lib/checkout";

export default function HotelBook({ hotel }: { hotel: Hotel }) {
  const router = useRouter();
  const iso = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const [cin, setCin] = useState(iso(7)); const [cout, setCout] = useState(iso(9)); const [g, setG] = useState(2);
  const nights = Math.max(1, Math.round((+new Date(cout) - +new Date(cin)) / 864e5));
  const total = hotel.price * nights;
  return (
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-[76px]">
      <div className="text-2xl font-extrabold text-brand">{bdt(hotel.price)} <span className="text-sm font-semibold text-slate-500">/ night</span></div>
      <div className="mt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3"><Field label="Check-in"><input type="date" value={cin} onChange={(e) => setCin(e.target.value)} className={inputCls} /></Field><Field label="Check-out"><input type="date" value={cout} min={cin} onChange={(e) => setCout(e.target.value)} className={inputCls} /></Field></div>
        <Field label="Guests"><select value={g} onChange={(e) => setG(+e.target.value)} className={inputCls}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} guest{n > 1 ? "s" : ""}</option>)}</select></Field>
      </div>
      <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 text-sm"><span>{nights} night{nights > 1 ? "s" : ""}</span><b>{bdt(total)}</b></div>
      <button onClick={() => { startCheckout({ type: "Hotel", title: hotel.name, detail: `${hotel.city} · ${nights} night${nights > 1 ? "s" : ""} · ${g} guest${g > 1 ? "s" : ""}`, date: cin, amount: total, pax: 1 }); router.push("/booking"); }} className={`${btnPrimary} mt-4 w-full py-3.5`}>Book now</button>
    </aside>
  );
}
