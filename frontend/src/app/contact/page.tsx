"use client";
import { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { btnPrimary, Container, Field, inputCls, PageHero } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { img } from "@/lib/img";

export default function Contact() {
  const { addMessage } = useAuth();
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" }); const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero title="Contact us" subtitle="Questions about a booking or a trip? We are here 24/7." image={img("city", 1400)} />
      <Container className="grid gap-8 py-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          {[[Phone, "Call us", "09613-000000 (24/7 hotline)"], [Mail, "Email", "support@roadfly.com"], [MapPin, "Head office", "House 12, Road 5, Gulshan-1, Dhaka 1212"], [Clock, "Office hours", "Sat–Thu, 9:00 AM – 8:00 PM"]].map(([I, t, d]) => { const Icon = I as typeof Phone; return (
            <div key={t as string} className="flex gap-4 rounded-2xl bg-sky-50 p-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand"><Icon className="h-5 w-5" /></span><div><b>{t as string}</b><p className="text-sm text-slate-600">{d as string}</p></div></div>); })}
          <iframe title="Map" className="h-56 w-full rounded-2xl border-0" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=90.405%2C23.775%2C90.430%2C23.795&layer=mapnik" />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-extrabold">Send us a message</h2>
          {sent ? <p className="mt-4 rounded-lg bg-green-50 p-4 text-sm font-semibold text-green-700">Thanks! Your message has been received. We will reply within 24 hours.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); addMessage(f); setSent(true); }} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2"><Field label="Name"><input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={inputCls} /></Field><Field label="Email"><input type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={inputCls} /></Field></div>
              <Field label="Subject"><input required value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} className={inputCls} /></Field>
              <Field label="Message"><textarea required rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={`${inputCls} h-auto py-3`} /></Field>
              <button className={btnPrimary}>Send message</button>
            </form>
          )}
        </div>
      </Container>
    </>
  );
}
