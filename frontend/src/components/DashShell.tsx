"use client";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth";

export type DashLink = { label: string; href: string; icon: React.ComponentType<{ className?: string }> };

export default function DashShell({ role, links, title, children }: { role: "user" | "admin"; links: DashLink[]; title: string; children: React.ReactNode }) {
  const { user, ready, logout } = useAuth();
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace(`/login?next=${path}`);
    else if (role === "admin" && user.role !== "admin") router.replace("/dashboard");
  }, [ready, user, role, router, path]);

  if (!ready || !user || (role === "admin" && user.role !== "admin")) return <p className="p-16 text-center text-slate-500">Loading…</p>;
  const isActive = (h: string) => (h === links[0].href ? path === h : path.startsWith(h));

  return (
    <div className="bg-slate-50">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[250px_1fr]">
        <aside className="min-w-0 lg:sticky lg:top-[76px] lg:self-start">
          <div className="rounded-2xl bg-white p-4">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              {user.avatar ? <img src={user.avatar} alt="" className="h-12 w-12 rounded-full" /> :
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-lg font-extrabold text-white">{user.name[0]}</span>}
              <div className="min-w-0"><b className="block truncate">{user.name}</b><span className="block truncate text-xs text-slate-500">{user.email}</span></div>
            </div>
            <nav className="mt-3 flex gap-1 overflow-x-auto lg:flex-col">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold ${isActive(l.href) ? "bg-navy text-white" : "hover:bg-sky-50"}`}>
                  <l.icon className="h-4 w-4" />{l.label}
                </Link>
              ))}
              <button onClick={() => { logout(); router.push("/"); }} className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </nav>
          </div>
        </aside>
        <section className="min-w-0">
          <h1 className="mb-5 text-2xl font-extrabold">{title}</h1>
          {children}
        </section>
      </div>
    </div>
  );
}

export const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`rounded-2xl bg-white p-4 sm:p-5 ${className}`}>{children}</div>;

export function Stat({ label, value, icon: I, tone = "brand" }: { label: string; value: string | number; icon: React.ComponentType<{ className?: string }>; tone?: "brand" | "green" | "amber" | "red" }) {
  const t = { brand: "bg-sky-100 text-brand", green: "bg-green-100 text-green-700", amber: "bg-amber-100 text-amber-700", red: "bg-red-100 text-red-600" }[tone];
  return (
    <Card className="flex items-center gap-4">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${t}`}><I className="h-6 w-6" /></span>
      <div><div className="text-2xl font-extrabold">{value}</div><div className="text-xs font-semibold text-slate-500">{label}</div></div>
    </Card>
  );
}

export function StatusBadge({ s }: { s: string }) {
  const c: Record<string, string> = { Confirmed: "bg-green-100 text-green-700", Completed: "bg-sky-100 text-brand", Pending: "bg-amber-100 text-amber-700", Cancelled: "bg-red-100 text-red-600", active: "bg-green-100 text-green-700", blocked: "bg-red-100 text-red-600" };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${c[s] ?? "bg-slate-100"}`}>{s}</span>;
}
