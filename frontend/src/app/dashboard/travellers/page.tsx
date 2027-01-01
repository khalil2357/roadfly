"use client";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Card } from "@/components/DashShell";
import { btnPrimary, Field, inputCls } from "@/components/ui";
import { uid, useAuth } from "@/lib/auth";

export default function Travellers() {
  const { user, travellers, setTravellers } = useAuth();
  const [, force] = useState(0);
  const [f, setF] = useState({ name: "", type: "Adult", dob: "", passport: "", nationality: "Bangladeshi" });
  if (!user) return null;
  const all = travellers(); const mine = all.filter((t) => t.userId === user.id);
  const add = (e: React.FormEvent) => { e.preventDefault(); setTravellers([...all, { ...f, id: uid(), userId: user.id }]); setF({ ...f, name: "", dob: "", passport: "" }); force((n) => n + 1); };
  const del = (id: string) => { setTravellers(all.filter((t) => t.id !== id)); force((n) => n + 1); };
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <Card>
        <h2 className="mb-3 font-extrabold">Saved travellers</h2>
        {mine.length === 0 ? <p className="py-8 text-center text-sm text-slate-500">No saved travellers yet. Add one to speed up checkout.</p> : (
          <ul className="divide-y divide-slate-100">
            {mine.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-3 py-3">
                <div><b className="block text-sm">{t.name}</b><span className="text-xs text-slate-500">{t.type} · DOB {t.dob} · Passport {t.passport || "—"} · {t.nationality}</span></div>
                <button onClick={() => del(t.id)} aria-label="Delete" className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
              </li>
            ))}
          </ul>
        )}
      </Card>
      <Card>
        <h2 className="mb-3 font-extrabold">Add traveller</h2>
        <form onSubmit={add} className="space-y-3">
          <Field label="Full name (as on passport)"><input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={inputCls} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Type"><select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })} className={inputCls}><option>Adult</option><option>Child</option><option>Infant</option></select></Field>
            <Field label="Date of birth"><input type="date" required value={f.dob} onChange={(e) => setF({ ...f, dob: e.target.value })} className={inputCls} /></Field>
          </div>
          <Field label="Passport number"><input value={f.passport} onChange={(e) => setF({ ...f, passport: e.target.value })} className={inputCls} /></Field>
          <Field label="Nationality"><input value={f.nationality} onChange={(e) => setF({ ...f, nationality: e.target.value })} className={inputCls} /></Field>
          <button className={`${btnPrimary} w-full`}>Save traveller</button>
        </form>
      </Card>
    </div>
  );
}
