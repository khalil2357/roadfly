"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Heart, X } from "lucide-react";
import { btnPrimary, Container, Field, inputCls } from "./ui";
import { bdt, Pkg } from "@/lib/content";
import { img } from "@/lib/img";
import { startCheckout } from "@/lib/checkout";
import { useAuth } from "@/lib/auth";

export default function PackageDetail({ p }: { p: Pkg }) {
  const router = useRouter();
  const { wishlist, toggleWish } = useAuth();
  const [, f] = useState(0);
  const [n, setN] = useState(2);
  const [date, setDate] = useState(() => { const d = new Date(); d.setDate(d.getDate() + 45); return d.toISOString().slice(0, 10); });
  const on = wishlist().includes(p.slug);
  return (
    <>
      <div className="relative h-64 overflow-hidden bg-navy sm:h-80">
        <img src={img(p.img, 1600)} alt={p.title} className="h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
        <Container className="absolute inset-x-0 bottom-0 pb-6 text-white"><span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">{p.kind} · {p.days} days</span><h1 className="mt-2 text-2xl font-extrabold sm:text-4xl">{p.title}</h1><p className="text-white/80">{p.dest}</p></Container>
      </div>
      <Container className="grid gap-8 py-10 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="grid gap-3 sm:grid-cols-2">{p.highlights.map((h) => <div key={h} className="flex items-center gap-2 rounded-xl bg-sky-50 px-4 py-3 text-sm font-bold"><Check className="h-4 w-4 text-brand" />{h}</div>)}</div>
          {(p.hotel || p.airline) && <div className="mt-5 flex flex-wrap gap-6 text-sm">{p.hotel && <span><b>Hotel:</b> {p.hotel}</span>}{p.airline && <span><b>Airline:</b> {p.airline}</span>}</div>}
          <h2 className="mt-8 text-xl font-extrabold">Itinerary</h2>
          <ol className="mt-4 space-y-4 border-l-2 border-brand/30 pl-5">{p.itinerary.map(([d, t]) => <li key={d} className="relative"><span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-brand" /><b>{d}</b><p className="text-sm text-slate-600">{t}</p></li>)}</ol>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div><h2 className="mb-3 text-lg font-extrabold">Included</h2><ul className="space-y-2 text-sm">{p.includes.map((i) => <li key={i} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-green-600" />{i}</li>)}</ul></div>
            <div><h2 className="mb-3 text-lg font-extrabold">Not included</h2><ul className="space-y-2 text-sm">{p.excludes.map((i) => <li key={i} className="flex gap-2"><X className="h-4 w-4 shrink-0 text-red-500" />{i}</li>)}</ul></div>
          </div>
        </div>
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-[76px]">
          <div className="text-xs text-slate-500">Price per person</div><div className="text-3xl font-extrabold text-brand">{bdt(p.price)}</div>
          <div className="mt-4 space-y-3"><Field label="Departure date"><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} /></Field>
            <Field label="Travellers"><select value={n} onChange={(e) => setN(+e.target.value)} className={inputCls}>{[1, 2, 3, 4, 5, 6, 8, 10].map((x) => <option key={x} value={x}>{x} traveller{x > 1 ? "s" : ""}</option>)}</select></Field></div>
          <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 font-extrabold"><span>Total</span><span>{bdt(p.price * n)}</span></div>
          <button onClick={() => { startCheckout({ type: p.kind === "Holiday" ? "Holiday" : "Umrah", title: p.title, detail: `${p.dest} · ${p.days} days · ${n} traveller${n > 1 ? "s" : ""}`, date, amount: p.price * n, pax: n }); router.push("/booking"); }} className={`${btnPrimary} mt-4 w-full py-3.5`}>Book this package</button>
          <button onClick={() => { toggleWish(p.slug); f((x) => x + 1); }} className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 py-2.5 text-sm font-bold hover:bg-slate-50"><Heart className={`h-4 w-4 ${on ? "fill-red-500 text-red-500" : ""}`} />{on ? "Saved" : "Save to wishlist"}</button>
        </aside>
      </Container>
    </>
  );
}
