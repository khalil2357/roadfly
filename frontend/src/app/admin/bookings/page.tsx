"use client";
import { useState } from "react";
import { Card, StatusBadge } from "@/components/DashShell";
import { inputCls } from "@/components/ui";
import { bdt } from "@/lib/content";
import { useAuth } from "@/lib/auth";

export default function AdminBookings() {
  const { bookings, setBookings, users } = useAuth();
  const [q, setQ] = useState(""); const [st, setSt] = useState("All"); const [, force] = useState(0);
  const all = bookings(); const us = users();
  const rows = all.filter((b) => (st === "All" || b.status === st) && `${b.pnr} ${b.title} ${us.find((u) => u.id === b.userId)?.name ?? ""}`.toLowerCase().includes(q.toLowerCase()));
  const setStatus = (id: string, status: string) => { setBookings(all.map((b) => (b.id === id ? { ...b, status: status as typeof b.status } : b))); force((n) => n + 1); };
  return (
    <Card>
      <div className="mb-4 flex flex-wrap gap-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search PNR, customer or trip" className={`${inputCls} max-w-xs`} />
        <select value={st} onChange={(e) => setSt(e.target.value)} className={`${inputCls} max-w-[180px]`}>{["All", "Confirmed", "Pending", "Completed", "Cancelled"].map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500"><tr>{["PNR", "Customer", "Service", "Trip", "Date", "Amount", "Status"].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((b) => (
              <tr key={b.id}>
                <td className="px-3 py-3 font-bold">{b.pnr}</td>
                <td className="px-3 py-3">{us.find((u) => u.id === b.userId)?.name ?? "Guest"}</td>
                <td className="px-3 py-3">{b.type}</td>
                <td className="max-w-[220px] truncate px-3 py-3">{b.title}</td>
                <td className="px-3 py-3">{b.date}</td>
                <td className="px-3 py-3 font-bold">{bdt(b.amount)}</td>
                <td className="px-3 py-3"><select value={b.status} onChange={(e) => setStatus(b.id, e.target.value)} className="rounded-lg border border-slate-300 px-2 py-1 text-xs font-bold">{["Confirmed", "Pending", "Completed", "Cancelled"].map((s) => <option key={s}>{s}</option>)}</select> <span className="hidden"><StatusBadge s={b.status} /></span></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={7} className="py-10 text-center text-slate-500">No bookings found.</td></tr>}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
