"use client";
import { useState } from "react";
import { CheckCircle2, FileText } from "lucide-react";
import { btnPrimary, Container, Field, inputCls, PageHero, SectionTitle } from "@/components/ui";
import { bdt, visaDocs, visas } from "@/lib/content";
import { img } from "@/lib/img";

export default function VisaPage() {
  const [sel, setSel] = useState(visas[0].country); const [sent, setSent] = useState(false);
  const v = visas.find((x) => x.country === sel)!;
  return (
    <>
      <PageHero title="Visa processing made simple" subtitle="Expert document checks, fast submission and status updates for 50+ countries." image={img("airport", 1400)} />
      <Container className="py-12">
        <SectionTitle title="Popular visa destinations" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {visas.map((x) => (
            <button key={x.country} onClick={() => { setSel(x.country); setSent(false); document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" }); }} className={`rounded-2xl border p-4 text-left transition hover:border-slate-300 ${sel === x.country ? "border-brand bg-sky-50" : "border-slate-200 bg-white"}`}>
              <div className="text-3xl">{x.flag}</div><b className="mt-2 block">{x.country}</b><span className="text-xs text-slate-500">{x.type}</span>
              <div className="mt-2 text-sm font-extrabold text-brand">{bdt(x.fee)}</div><div className="text-xs text-slate-500">{x.days}</div>
            </button>
          ))}
        </div>
        <div id="apply" className="mt-12 grid gap-8 scroll-mt-24 lg:grid-cols-2">
          <div className="rounded-2xl bg-sky-50 p-6">
            <h2 className="text-xl font-extrabold">{v.flag} {v.country} – {v.type}</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm"><div><dt className="text-slate-500">Processing time</dt><dd className="font-bold">{v.days}</dd></div><div><dt className="text-slate-500">Service fee</dt><dd className="font-bold">{bdt(v.fee)}</dd></div></dl>
            <h3 className="mt-6 flex items-center gap-2 font-extrabold"><FileText className="h-5 w-5 text-brand" /> Required documents</h3>
            <ul className="mt-3 space-y-2 text-sm">{visaDocs.map((d) => <li key={d} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />{d}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-extrabold">Start your application</h2>
            {sent ? <p className="mt-4 rounded-lg bg-green-50 p-4 text-sm font-semibold text-green-700">Thank you! Our visa team will call you within 2 working hours to confirm documents.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-4 space-y-3">
                <Field label="Destination"><select value={sel} onChange={(e) => setSel(e.target.value)} className={inputCls}>{visas.map((x) => <option key={x.country}>{x.country}</option>)}</select></Field>
                <div className="grid gap-3 sm:grid-cols-2"><Field label="Full name"><input required className={inputCls} /></Field><Field label="Mobile"><input required className={inputCls} /></Field></div>
                <div className="grid gap-3 sm:grid-cols-2"><Field label="Email"><input type="email" required className={inputCls} /></Field><Field label="Applicants"><select className={inputCls}>{[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}</select></Field></div>
                <Field label="Planned travel date"><input type="date" required className={inputCls} /></Field>
                <button className={`${btnPrimary} w-full`}>Submit application</button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
