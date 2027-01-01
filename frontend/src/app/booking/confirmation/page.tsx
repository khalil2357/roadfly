"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Printer } from "lucide-react";
import { btnOutline, btnPrimary, Container } from "@/components/ui";
import { bdt } from "@/lib/content";
import { Booking, useAuth } from "@/lib/auth";

function Body() {
  const pnr = useSearchParams().get("pnr");
  const { bookings, ready } = useAuth();
  const [b, setB] = useState<Booking | null | undefined>(undefined);
  useEffect(() => { if (ready) setB(bookings().find((x) => x.pnr === pnr) ?? null); }, [ready, pnr, bookings]);
  if (b === undefined) return <p className="p-16 text-center text-slate-500">Loading…</p>;
  if (!b) return <Container className="py-20 text-center"><h1 className="text-2xl font-extrabold">Booking not found</h1><Link href="/manage-booking" className={`${btnPrimary} mt-5`}>Manage booking</Link></Container>;
  return (
    <Container className="max-w-2xl py-12">
      <div className="rounded-2xl bg-white p-6 text-center sm:p-10">
        <CheckCircle2 className="mx-auto h-16 w-16 text-green-600" />
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">Booking confirmed!</h1>
        <p className="mt-1 text-slate-500">A confirmation has been sent to your email.</p>
        <div className="mx-auto mt-6 inline-block rounded-xl bg-sky-50 px-8 py-3"><div className="text-xs font-bold text-slate-500">BOOKING REFERENCE (PNR)</div><div className="text-3xl font-extrabold tracking-widest text-brand">{b.pnr}</div></div>
        <dl className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-left text-sm">
          {[["Service", b.type], ["Trip", b.title], ["Details", b.detail], ["Travel date", b.date], ["Amount paid", bdt(b.amount)]].map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-slate-500">{k}</dt><dd className="text-right font-bold">{v}</dd></div>)}
        </dl>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/dashboard/bookings" className={btnPrimary}>View my bookings</Link><button onClick={() => window.print()} className={btnOutline}><Printer className="h-4 w-4" /> Print</button></div>
      </div>
    </Container>
  );
}
export default function Confirmation() { return <div className="bg-slate-50"><Suspense><Body /></Suspense></div>; }
