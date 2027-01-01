"use client";
import { useState } from "react";
import Link from "next/link";
import { Accordion, btnPrimary, Container, PageHero } from "@/components/ui";
import { faqs } from "@/lib/content";
import { img } from "@/lib/img";

export default function Faq() {
  const [cat, setCat] = useState(faqs[0].cat);
  const cur = faqs.find((f) => f.cat === cat)!;
  return (
    <>
      <PageHero title="Help center" subtitle="Answers to the most common questions about booking and travelling with RoadFly." image={img("sky", 1400)} />
      <Container className="grid gap-8 py-12 lg:grid-cols-[240px_1fr]">
        <div className="flex gap-2 overflow-x-auto lg:flex-col">{faqs.map((f) => <button key={f.cat} onClick={() => setCat(f.cat)} className={`shrink-0 rounded-lg px-4 py-2.5 text-left text-sm font-bold ${cat === f.cat ? "bg-navy text-white" : "bg-slate-100 hover:bg-slate-200"}`}>{f.cat}</button>)}</div>
        <div><Accordion key={cat} items={cur.items} />
          <div className="mt-8 rounded-2xl bg-sky-50 p-6 text-center"><b>Still need help?</b><p className="mt-1 text-sm text-slate-600">Our team is available 24/7.</p><Link href="/contact" className={`${btnPrimary} mt-4`}>Contact support</Link></div></div>
      </Container>
    </>
  );
}
