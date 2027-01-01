"use client";
import { useState } from "react";
import { btnPrimary, Container, Field, inputCls, PageHero } from "@/components/ui";
import { StatusBadge } from "@/components/DashShell";
import { bdt } from "@/lib/content";
import { Booking, useAuth } from "@/lib/auth";
import { img } from "@/lib/img";

export default function ManageBooking() {
  const { bookings } = useAuth();
  const [pnr, setPnr] = useState(""); const [email, setEmail] = useState(""); const [res, setRes] = useState<Booking | null | undefined>(undefined);
  return (
    <>
      <PageHero title="Manage your booking" subtitle="Enter your booking reference to view, change or cancel a trip." image={img("plane", 1400)} />
      <Container className="max-w-xl py-12">
        <form onSubmit={(e) => { e.preventDefault(); setRes(bookings().find((b) => b.pnr.toUpperCase() === pnr.trim().toUpperCase()) ?? null); }} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <Field label="Booking reference (PNR)"><input required value={pnr} onChange={(e) => setPnr(e.target.value)} className={inputCls} placeholder="e.g. AB3KD7" /></Field>
          <Field label="Email used for booking"><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} /></Field>
          <button className={`${btnPrimary} w-full`}>Find booking</button>
        </form>
        {res === null && <p className="mt-5 rounded-lg bg-red-50 p-4 text-sm font-semibold text-red-600">No booking found for that reference.</p>}
        {res && (
          <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between gap-2"><div><span className="text-xs font-bold text-brand">{res.type.toUpperCase()}</span><b className="block text-lg">{res.title}</b><span className="text-sm text-slate-500">{res.detail}</span></div><StatusBadge s={res.status} /></div>
            <div className="mt-3 flex justify-between border-t border-slate-100 pt-3 text-sm"><span>Travel date <b>{res.date}</b></span><b>{bdt(res.amount)}</b></div>
          </div>
        )}
      </Container>
    </>
  );
}
