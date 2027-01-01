"use client";
import { useState } from "react";
import { Copy } from "lucide-react";
import { Container, PageHero } from "@/components/ui";
import { offers } from "@/lib/content";
import { img } from "@/lib/img";

const tags = ["All", "Flights", "Hotels", "Bus", "Holidays", "Umrah", "eSIM"];
export default function OffersPage() {
  const [t, setT] = useState("All"); const [c, setC] = useState("");
  return (
    <>
      <PageHero title="Offers & promotions" subtitle="Save more on every trip with exclusive coupon codes." image={img("beach", 1400)} />
      <Container className="py-12">
        <div className="mb-6 flex gap-2 overflow-x-auto">{tags.map((x) => <button key={x} onClick={() => setT(x)} className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-bold ${t === x ? "bg-navy text-white" : "bg-slate-100 hover:bg-slate-200"}`}>{x}</button>)}</div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offers.filter((o) => t === "All" || o.tag === t).map((o) => (
            <div key={o.code} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="relative h-44"><img src={img(o.img, 700)} alt={o.title} loading="lazy" className="h-full w-full object-cover" /><span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold">{o.tag}</span></div>
              <div className="p-4"><h3 className="font-extrabold">{o.title}</h3><p className="mt-1 text-sm text-slate-600">{o.desc}</p>
                <div className="mt-4 flex items-center justify-between gap-2"><button onClick={() => { navigator.clipboard?.writeText(o.code); setC(o.code); }} className="flex items-center gap-2 rounded-lg border-2 border-dashed border-brand px-3 py-1.5 text-sm font-extrabold text-brand"><Copy className="h-4 w-4" />{c === o.code ? "Copied!" : o.code}</button><span className="text-xs text-slate-500">Till {o.until}</span></div></div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
