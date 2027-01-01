"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CreditCard, Lock, ShieldCheck } from "lucide-react";
import { btnPrimary, Container, Field, inputCls } from "@/components/ui";
import { bdt, offers } from "@/lib/content";
import { useAuth } from "@/lib/auth";
import { CheckoutItem, clearCheckout, readCheckout } from "@/lib/checkout";

const methods = ["Visa / Mastercard", "bKash", "Nagad", "Rocket", "Internet banking"];

export default function BookingPage() {
  const { user, ready, addBooking, update } = useAuth();
  const router = useRouter();
  const [item, setItem] = useState<CheckoutItem | null | undefined>(undefined);
  const [trav, setTrav] = useState<{ name: string; dob: string; passport: string }[]>([]);
  const [contact, setContact] = useState({ email: "", phone: "" });
  const [method, setMethod] = useState(methods[0]); const [code, setCode] = useState(""); const [disc, setDisc] = useState(0);
  const [agree, setAgree] = useState(false); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);

  useEffect(() => {
    const i = readCheckout(); setItem(i);
    if (i) setTrav(Array.from({ length: i.pax }, () => ({ name: "", dob: "", passport: "" })));
  }, []);
  useEffect(() => {
    if (ready && !user) router.replace("/login?next=/booking");
    if (user) setContact((c) => ({ email: c.email || user.email, phone: c.phone || user.phone || "" }));
  }, [ready, user, router]);

  if (item === undefined || !ready || !user) return <p className="p-16 text-center text-slate-500">Loading…</p>;
  if (!item) return <Container className="py-20 text-center"><h1 className="text-2xl font-extrabold">Nothing to book yet</h1><p className="mt-2 text-slate-500">Choose a flight, hotel or package first.</p><Link href="/flights" className={`${btnPrimary} mt-5`}>Search flights</Link></Container>;

  const fees = Math.round(item.amount * 0.02);
  const total = Math.max(0, item.amount + fees - disc);
  const apply = () => {
    const o = offers.find((x) => x.code === code.trim().toUpperCase());
    if (!o) { setDisc(0); return setErr("Invalid promo code."); }
    setErr(""); setDisc(Math.min(Math.round(item.amount * 0.08), 4000));
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree) return setErr("Please accept the terms to continue.");
    setBusy(true);
    setTimeout(() => {
      const b = addBooking({ type: item.type, title: item.title, detail: item.detail, date: item.date, amount: total, status: "Confirmed" });
      clearCheckout();
      void update;
      router.push(`/booking/confirmation?pnr=${b.pnr}`);
    }, 900);
  };

  return (
    <div className="bg-slate-50 py-8">
      <Container className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <form id="checkout" onSubmit={submit} className="space-y-5">
          <section className="rounded-2xl bg-white p-5">
            <h2 className="mb-4 text-lg font-extrabold">Traveller details</h2>
            <div className="space-y-5">
              {trav.map((t, i) => (
                <div key={i} className="grid gap-3 sm:grid-cols-3">
                  <Field label={`Traveller ${i + 1} – full name`}><input required value={t.name} onChange={(e) => setTrav(trav.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} className={inputCls} placeholder="As on passport / NID" /></Field>
                  <Field label="Date of birth"><input type="date" required value={t.dob} onChange={(e) => setTrav(trav.map((x, j) => (j === i ? { ...x, dob: e.target.value } : x)))} className={inputCls} /></Field>
                  <Field label="Passport / NID no."><input value={t.passport} onChange={(e) => setTrav(trav.map((x, j) => (j === i ? { ...x, passport: e.target.value } : x)))} className={inputCls} /></Field>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-2xl bg-white p-5">
            <h2 className="mb-4 text-lg font-extrabold">Contact information</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Email"><input type="email" required value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className={inputCls} /></Field>
              <Field label="Mobile"><input required value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className={inputCls} placeholder="01XXXXXXXXX" /></Field>
            </div>
          </section>
          <section className="rounded-2xl bg-white p-5">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold"><CreditCard className="h-5 w-5" /> Payment method</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {methods.map((m) => (
                <label key={m} className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm font-bold ${method === m ? "border-brand bg-sky-50" : "border-slate-300"}`}>
                  <input type="radio" name="m" checked={method === m} onChange={() => setMethod(m)} className="accent-[#0b63e5]" />{m}
                </label>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-2 text-xs text-slate-500"><Lock className="h-3.5 w-3.5" /> Demo checkout: no real payment is taken.</p>
          </section>
          <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 accent-[#0b63e5]" /> I agree to the <Link href="/terms" className="font-bold text-brand">Terms</Link> and <Link href="/refund-policy" className="font-bold text-brand">Refund Policy</Link>.</label>
          {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600">{err}</p>}
          <button disabled={busy} className={`${btnPrimary} w-full py-4 text-base lg:hidden`}>{busy ? "Processing…" : `Pay ${bdt(total)}`}</button>
        </form>
        <aside className="lg:sticky lg:top-[76px] lg:self-start">
          <div className="rounded-2xl bg-white p-5">
            <span className="text-xs font-bold text-brand">{item.type.toUpperCase()}</span>
            <h3 className="mt-1 font-extrabold">{item.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
            <p className="mt-1 text-sm text-slate-500">Date: <b>{item.date}</b></p>
            <div className="mt-4 flex gap-2"><input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code" className={inputCls} /><button type="button" onClick={apply} className="rounded-lg border-2 border-navy px-4 text-sm font-bold hover:bg-navy hover:text-white">Apply</button></div>
            <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
              <div className="flex justify-between"><dt>Fare</dt><dd>{bdt(item.amount)}</dd></div>
              <div className="flex justify-between"><dt>Service fee</dt><dd>{bdt(fees)}</dd></div>
              {disc > 0 && <div className="flex justify-between text-green-700"><dt>Discount</dt><dd>− {bdt(disc)}</dd></div>}
              <div className="flex justify-between border-t border-slate-100 pt-3 text-lg font-extrabold"><dt>Total</dt><dd className="text-brand">{bdt(total)}</dd></div>
            </dl>
            <button type="submit" form="checkout" disabled={busy} className={`${btnPrimary} mt-4 hidden w-full py-4 text-base lg:flex`}>{busy ? "Processing…" : `Pay ${bdt(total)}`}</button>
            <p className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500"><ShieldCheck className="h-4 w-4 text-green-600" /> Secure checkout</p>
          </div>
        </aside>
      </Container>
    </div>
  );
}
