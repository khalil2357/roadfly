"use client";
import { useState } from "react";
import { Card } from "@/components/DashShell";
import { btnPrimary, Field, inputCls } from "@/components/ui";
import { useAuth } from "@/lib/auth";

export default function Profile() {
  const { user, update } = useAuth();
  const [f, setF] = useState(() => ({ name: user?.name ?? "", phone: user?.phone ?? "", dob: user?.dob ?? "", gender: user?.gender ?? "", nationality: user?.nationality ?? "", passport: user?.passport ?? "", address: user?.address ?? "" }));
  const [pw, setPw] = useState({ cur: "", next: "" }); const [msg, setMsg] = useState(""); const [pmsg, setPmsg] = useState("");
  if (!user) return null;
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
      <Card>
        <h2 className="mb-4 font-extrabold">Personal information</h2>
        <form onSubmit={(e) => { e.preventDefault(); update(f); setMsg("Profile saved."); }} className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name"><input required value={f.name} onChange={set("name")} className={inputCls} /></Field>
          <Field label="Email"><input value={user.email} disabled className={`${inputCls} bg-slate-100`} /></Field>
          <Field label="Mobile"><input value={f.phone} onChange={set("phone")} className={inputCls} /></Field>
          <Field label="Date of birth"><input type="date" value={f.dob} onChange={set("dob")} className={inputCls} /></Field>
          <Field label="Gender"><select value={f.gender} onChange={set("gender")} className={inputCls}><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select></Field>
          <Field label="Nationality"><input value={f.nationality} onChange={set("nationality")} className={inputCls} /></Field>
          <Field label="Passport number"><input value={f.passport} onChange={set("passport")} className={inputCls} /></Field>
          <Field label="Address"><input value={f.address} onChange={set("address")} className={inputCls} /></Field>
          <div className="flex items-center gap-3 sm:col-span-2"><button className={btnPrimary}>Save changes</button>{msg && <span className="text-sm font-semibold text-green-700">{msg}</span>}</div>
        </form>
      </Card>
      <Card>
        <h2 className="mb-4 font-extrabold">Security</h2>
        {user.provider === "google" ? <p className="text-sm text-slate-500">You signed in with Google, so your password is managed by Google.</p> : (
          <form onSubmit={(e) => { e.preventDefault(); if (pw.cur !== user.password) return setPmsg("Current password is incorrect."); if (pw.next.length < 6) return setPmsg("New password must be 6+ characters."); update({ password: pw.next }); setPw({ cur: "", next: "" }); setPmsg("Password updated."); }} className="space-y-3">
            <Field label="Current password"><input type="password" value={pw.cur} onChange={(e) => setPw({ ...pw, cur: e.target.value })} className={inputCls} /></Field>
            <Field label="New password"><input type="password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} className={inputCls} /></Field>
            <button className={`${btnPrimary} w-full`}>Update password</button>{pmsg && <p className="text-sm font-semibold text-slate-600">{pmsg}</p>}
          </form>
        )}
      </Card>
    </div>
  );
}
