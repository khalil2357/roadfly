"use client";
import { useState } from "react";
import { Card, StatusBadge } from "@/components/DashShell";
import { bdt } from "@/lib/content";
import { useAuth } from "@/lib/auth";

const tabs = ["All", "Confirmed", "Pending", "Completed", "Cancelled"];
export default function Bookings() {
  const { user, bookings, setBookings } = useAuth();
  const [tab, setTab] = useState("All");
  const [, force] = useState(0);
  if (!user) return null;
  const all = bookings();
  const mine = all.filter((b) => b.userId === user.id && (tab === "All" || b.status === tab));
  const cancel = (id: string) => { setBookings(all.map((b) => (b.id === id ? { ...b, status: "Cancelled" as const } : b))); force((n) => n + 1); };
  return (
    <Card>
      <div className="mb-4 flex gap-2 overflow-x-auto">
        {tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-bold ${tab === t ? "bg-navy text-white" : "bg-slate-100"}`}>{t}</button>)}
      </div>
      {mine.length === 0 ? <p className="py-10 text-center text-sm text-slate-500">No bookings found.</p> : (
        <ul className="space-y-3">
          {mine.map((b) => (
            <li key={b.id} className="rounded-xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div><span className="text-xs font-bold text-brand">{b.type.toUpperCase()}</span><b className="block">{b.title}</b><span className="text-sm text-slate-500">{b.detail}</span></div>
                <StatusBadge s={b.status} />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-sm">
                <span>Travel date: <b>{b.date}</b> · PNR <b>{b.pnr}</b></span>
                <span className="flex items-center gap-3"><b>{bdt(b.amount)}</b>
                  {(b.status === "Confirmed" || b.status === "Pending") && <button onClick={() => cancel(b.id)} className="rounded-lg border border-red-300 px-3 py-1 text-xs font-bold text-red-600 hover:bg-red-50">Cancel</button>}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
