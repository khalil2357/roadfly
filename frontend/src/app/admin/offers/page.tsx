"use client";
import { useState } from "react";
import { Card } from "@/components/DashShell";
import { btnPrimary, Field, inputCls } from "@/components/ui";
import { offers as seed } from "@/lib/content";

export default function AdminOffers() {
  const [list, setList] = useState(seed.map(({ title, code, until, tag }) => ({ title, code, until, tag })));
  const [f, setF] = useState({ title: "", code: "", until: "", tag: "Flights" });
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <Card>
        <h2 className="mb-3 font-extrabold">Active offers ({list.length})</h2>
        <ul className="divide-y divide-slate-100">{list.map((o) => (
          <li key={o.code} className="flex items-center justify-between gap-3 py-3 text-sm"><span className="min-w-0"><b className="block truncate">{o.title}</b><span className="text-xs text-slate-500">{o.tag} · Code {o.code} · until {o.until}</span></span>
            <button onClick={() => setList(list.filter((x) => x.code !== o.code))} className="shrink-0 text-xs font-bold text-red-600">Remove</button></li>))}</ul>
      </Card>
      <Card>
        <h2 className="mb-3 font-extrabold">Create offer</h2>
        <form onSubmit={(e) => { e.preventDefault(); setList([f, ...list]); setF({ title: "", code: "", until: "", tag: "Flights" }); }} className="space-y-3">
          <Field label="Title"><input required value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} className={inputCls} /></Field>
          <Field label="Promo code"><input required value={f.code} onChange={(e) => setF({ ...f, code: e.target.value.toUpperCase() })} className={inputCls} /></Field>
          <Field label="Valid until"><input required value={f.until} onChange={(e) => setF({ ...f, until: e.target.value })} className={inputCls} placeholder="31 Mar 2027" /></Field>
          <Field label="Category"><select value={f.tag} onChange={(e) => setF({ ...f, tag: e.target.value })} className={inputCls}>{["Flights", "Hotels", "Bus", "Holidays", "Umrah", "eSIM"].map((t) => <option key={t}>{t}</option>)}</select></Field>
          <button className={`${btnPrimary} w-full`}>Publish offer</button>
          <p className="text-xs text-slate-500">Demo only: offers created here are not saved to the public Offers page until a backend is connected.</p>
        </form>
      </Card>
    </div>
  );
}
