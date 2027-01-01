"use client";
import Link from "next/link";
import { Briefcase, CircleDollarSign, Clock, Users } from "lucide-react";
import { Card, Stat, StatusBadge } from "@/components/DashShell";
import { bdt } from "@/lib/content";
import { useAuth } from "@/lib/auth";

export default function AdminHome() {
  const { bookings, users } = useAuth();
  const b = bookings(); const u = users();
  const revenue = b.filter((x) => x.status !== "Cancelled").reduce((s, x) => s + x.amount, 0);
  const types = ["Flight", "Hotel", "Bus", "Holiday", "Umrah", "eSIM", "Visa"];
  const byType = types.map((t) => ({ t, v: b.filter((x) => x.type === t && x.status !== "Cancelled").reduce((s, x) => s + x.amount, 0) }));
  const max = Math.max(...byType.map((x) => x.v), 1);
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 [&>*]:min-w-0">
        <Stat label="Total revenue" value={bdt(revenue)} icon={CircleDollarSign} tone="green" />
        <Stat label="Bookings" value={b.length} icon={Briefcase} />
        <Stat label="Pending" value={b.filter((x) => x.status === "Pending").length} icon={Clock} tone="amber" />
        <Stat label="Registered users" value={u.filter((x) => x.role === "user").length} icon={Users} tone="brand" />
      </div>
      <div className="grid gap-5 xl:grid-cols-2 [&>*]:min-w-0">
        <Card>
          <h2 className="mb-4 font-extrabold">Revenue by service</h2>
          <div className="space-y-3">
            {byType.map(({ t, v }) => (
              <div key={t}><div className="mb-1 flex justify-between text-xs font-bold"><span>{t}</span><span>{bdt(v)}</span></div>
                <div className="h-2.5 rounded-full bg-slate-100"><div className="h-2.5 rounded-full bg-brand" style={{ width: `${(v / max) * 100}%` }} /></div></div>
            ))}
          </div>
        </Card>
        <Card>
          <div className="mb-3 flex items-center justify-between"><h2 className="font-extrabold">Latest bookings</h2><Link href="/admin/bookings" className="text-sm font-bold text-brand">View all</Link></div>
          <ul className="divide-y divide-slate-100">
            {b.slice(0, 6).map((x) => (
              <li key={x.id} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                <span className="min-w-0"><b className="block truncate">{x.title}</b><span className="text-xs text-slate-500">{x.type} · {u.find((y) => y.id === x.userId)?.name ?? "Guest"}</span></span>
                <span className="flex shrink-0 items-center gap-2"><b>{bdt(x.amount)}</b><StatusBadge s={x.status} /></span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
