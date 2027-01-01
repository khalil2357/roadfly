"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Globe2, QrCode, Zap } from "lucide-react";
import { Container, PageHero, SectionTitle } from "@/components/ui";
import { bdt, esim } from "@/lib/content";
import { img } from "@/lib/img";
import { startCheckout } from "@/lib/checkout";

export default function EsimPage() {
  const router = useRouter();
  const [c, setC] = useState(esim[0]);
  return (
    <>
      <PageHero title="Stay connected abroad with RoadFly eSIM" subtitle="Instant data in 100+ countries. No roaming bills, no SIM swapping." image={img("phone", 1400)} />
      <Container className="py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {[[Zap, "Instant activation", "Scan a QR code and connect in under 2 minutes."], [Globe2, "100+ destinations", "Country and regional plans for popular routes."], [QrCode, "Keep your number", "Your main SIM stays active for calls and OTPs."]].map(([I, t, d]) => {
            const Icon = I as typeof Zap;
            return <div key={t as string} className="rounded-2xl bg-sky-50 p-5"><Icon className="h-8 w-8 text-brand" /><b className="mt-3 block">{t as string}</b><p className="mt-1 text-sm text-slate-600">{d as string}</p></div>;
          })}
        </div>
        <div className="mt-12"><SectionTitle title="Choose your destination" /></div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {esim.map((e) => <button key={e.country} onClick={() => setC(e)} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold ${c.country === e.country ? "border-navy bg-navy text-white" : "border-slate-300 hover:border-brand"}`}>{e.flag} {e.country}</button>)}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {c.plans.map(([data, days, price]) => (
            <div key={data} className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
              <div className="text-3xl">{c.flag}</div><div className="mt-2 text-3xl font-extrabold">{data}</div><div className="text-sm text-slate-500">{days} days validity</div>
              <div className="mt-3 text-2xl font-extrabold text-brand">{bdt(price)}</div>
              <button onClick={() => { startCheckout({ type: "eSIM", title: `${c.country} eSIM – ${data}`, detail: `${days} days`, date: new Date().toISOString().slice(0, 10), amount: price, pax: 1 }); router.push("/booking"); }} className="mt-4 w-full rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-blue-700">Buy now</button>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
