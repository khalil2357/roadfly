"use client";
import Link from "next/link";
import { Briefcase, CalendarClock, Plane, Wallet } from "lucide-react";
import { Card, Stat, StatusBadge } from "@/components/DashShell";
import { bdt } from "@/lib/content";
import { useAuth } from "@/lib/auth";

export default function Overview() {
  const { user, bookings } = useAuth();
  if (!user) return null;
  const mine = bookings().filter((b) => b.userId === user.id);
  const upcoming = mine.filter((b) => b.status === "Confirmed" || b.status === "Pending");
  const spent = mine.filter((b) => b.status !== "Cancelled").reduce((s, b) => s + b.amount, 0);
  return (
    <div className="space-y-5">
      <Card className="bg-gradient-to-r from-navy to-brand text-white">
        <h2 className="text-xl font-extrabold">Hello, {user.name.split(" ")[0]} 👋</h2>
        <p className="mt-1 text-sm text-white/80">Ready for your next trip? Search flights, hotels and packages in seconds.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[["Flights", "/flights"], ["Hotels", "/hotels"], ["Holidays", "/holidays"], ["Umrah", "/hajj-umrah"]].map(([l, h]) => <Link key={h} href={h} className="rounded-lg bg-white/15 px-4 py-2 text-sm font-bold hover:bg-white/25">{l}</Link>)}
        </div>
      </Card>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total bookings" value={mine.length} icon={Briefcase} />
        <Stat label="Upcoming trips" value={upcoming.length} icon={CalendarClock} tone="amber" />
        <Stat label="Total spent" value={bdt(spent)} icon={Plane} tone="green" />
        <Stat label="Wallet balance" value={bdt(user.wallet)} icon={Wallet} tone="brand" />
      </div>
      <Card>
        <div className="mb-3 flex items-center justify-between"><h2 className="font-extrabold">Recent bookings</h2><Link href="/dashboard/bookings" className="text-sm font-bold text-brand">View all</Link></div>
        {mine.length === 0 ? <p className="py-6 text-center text-sm text-slate-500">No bookings yet.</p> : (
          <ul className="divide-y divide-slate-100">
            {mine.slice(0, 5).map((b) => (
              <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div><b className="block text-sm">{b.title}</b><span className="text-xs text-slate-500">{b.type} · {b.date} · PNR {b.pnr}</span></div>
                <div className="flex items-center gap-3"><b className="text-sm">{bdt(b.amount)}</b><StatusBadge s={b.status} /></div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
