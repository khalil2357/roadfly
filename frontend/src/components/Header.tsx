"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BedDouble, BookOpen, Bus, CalendarCheck, CircleHelp, Crown, FileText, Globe2, Headphones, Heart, Info, Landmark, LayoutDashboard, LogIn, Mail, Menu, Palmtree, Plane, Smartphone, Tag, Ticket, UserPlus, UserRound, Users, X } from "lucide-react";
import { nav } from "@/lib/content";
import { useAuth } from "@/lib/auth";

type Item = [string, string, React.ComponentType<{ className?: string; strokeWidth?: number }>];
const travel: Item[] = [["Flight", "/flights", Plane], ["Hajj & Umrah", "/hajj-umrah", Landmark], ["Hotel", "/hotels", BedDouble], ["Bus", "/bus", Bus], ["Holidays", "/holidays", Palmtree], ["Visa", "/visa", FileText], ["eSIM", "/esim", Smartphone]];
const extras: Item[] = [["Offers", "/offers", Tag], ["Manage Booking", "/manage-booking", Ticket], ["Travel Blog", "/blog", BookOpen]];
const company: Item[] = [["About Us", "/about", Info], ["Contact", "/contact", Mail], ["Help Center", "/faq", CircleHelp]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const { user, logout } = useAuth();
  const home = path === "/";
  const solid = !home || scrolled;
  const active = (h: string) => path === h || path.startsWith(h + "/");
  const dash = user ? (user.role === "admin" ? "/admin" : "/dashboard") : "/login";

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const account: Item[] = !user ? [["Sign in", "/login", LogIn], ["Create account", "/register", UserPlus]]
    : user.role === "admin" ? [["Admin dashboard", "/admin", LayoutDashboard], ["Bookings", "/admin/bookings", CalendarCheck], ["Users", "/admin/users", Users], ["Messages", "/admin/messages", Mail]]
    : [["Bookings", "/dashboard/bookings", CalendarCheck], ["Travellers", "/dashboard/travellers", Users], ["Saved", "/dashboard/wishlist", Heart], ["My Profile", "/dashboard/profile", UserRound]];
  const initials = user ? user.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase() : "";
  const Col = ({ title, items }: { title: string; items: Item[] }) => (
    <div>
      <h3 className="mb-2 text-[15px] font-semibold text-navy">{title}</h3>
      <ul>{items.map(([l, h, I]) => (
        <li key={h}><Link href={h} onClick={() => setOpen(false)} className={`group flex items-center gap-3 py-2 text-[15px] transition hover:text-brand ${active(h) ? "text-brand" : "text-slate-600"}`}>
          <I className="h-5 w-5 text-brand/80 group-hover:text-brand" strokeWidth={1.5} />{l}</Link></li>))}</ul>
    </div>
  );

  const pill = "grid h-9 w-9 place-items-center rounded-full bg-navy text-xs font-bold text-white transition hover:bg-brand";
  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${solid ? "border-b border-slate-200/70 bg-white" : "border-b border-transparent bg-transparent"}`}>
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-4 sm:px-6">
        <Link href="/" className="shrink-0"><img src="/logo.png" alt="RoadFly" className="h-9 w-auto sm:h-10" /></Link>
        <nav className="hidden items-center gap-1 text-[14px] font-normal text-navy xl:flex">
          {nav.map((l) => <Link key={l.href} href={l.href} className={`rounded-full px-3.5 py-2 transition hover:bg-slate-100 hover:text-navy ${active(l.href) ? "bg-slate-100 text-navy" : ""}`}>{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href="tel:+8809613000000" className="flex items-center gap-2 text-sm font-semibold text-navy"><Headphones className="h-5 w-5" /><span className="hidden sm:inline">Support</span></a>
          <Link href={dash} aria-label={user ? "Dashboard" : "Sign in"} className={pill}>{user ? initials : <UserRound className="h-4 w-4" />}</Link>
          <button aria-label="Menu" onClick={() => setOpen(true)} className={pill}><Menu className="h-4 w-4" /></button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-navy/30" onClick={() => setOpen(false)} />
          <div className="rf-drop relative max-h-[100svh] overflow-y-auto bg-white">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
              <div className="flex h-[60px] items-center justify-between border-b border-slate-200">
                <Link href="/" onClick={() => setOpen(false)}><img src="/logo.png" alt="RoadFly" className="h-9 w-auto sm:h-10" /></Link>
                <button aria-label="Close menu" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full text-navy hover:bg-slate-100"><X className="h-6 w-6" strokeWidth={1.75} /></button>
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-6 py-6 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_1fr_1.3fr] lg:py-8">
                <Col title="Travel" items={travel} />
                <Col title="Extras" items={extras} />
                <Col title="Company" items={company} />
                <Col title="Account" items={account} />
                <div className="col-span-2 sm:col-span-3 lg:col-span-1">
                  {user ? (
                    <div className="rounded-2xl bg-slate-100 p-5">
                      <div className="flex items-start justify-between gap-3">
                        {user.avatar ? <img src={user.avatar} alt="" className="h-11 w-11 rounded-full" /> : <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-sm font-semibold text-white">{initials}</span>}
                        <span className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-navy"><Crown className="h-4 w-4 text-amber-500" strokeWidth={1.75} />{user.role === "admin" ? "Admin" : "Member"}</span>
                      </div>
                      <p className="mt-4 text-lg font-semibold text-navy">{user.name}</p>
                      <p className="truncate text-sm text-slate-500">{user.email}</p>
                      <div className="mt-4 flex gap-2">
                        <Link href={dash} onClick={() => setOpen(false)} className="flex-1 rounded-full bg-navy py-2 text-center text-sm font-medium text-white hover:bg-brand">{user.role === "admin" ? "Admin panel" : "My account"}</Link>
                        <button onClick={() => { logout(); setOpen(false); }} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-white">Sign out</button>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-slate-100 p-5">
                      <Globe2 className="h-8 w-8 text-brand" strokeWidth={1.5} />
                      <p className="mt-3 text-lg font-semibold text-navy">Travel smarter with RoadFly</p>
                      <p className="text-sm text-slate-500">Sign in to manage bookings and unlock member deals.</p>
                      <Link href="/login" onClick={() => setOpen(false)} className="mt-4 block rounded-full bg-navy py-2 text-center text-sm font-medium text-white hover:bg-brand">Sign in</Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
