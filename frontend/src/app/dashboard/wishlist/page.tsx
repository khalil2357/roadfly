"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Card } from "@/components/DashShell";
import { bdt, hotels, packages } from "@/lib/content";
import { img } from "@/lib/img";
import { useAuth } from "@/lib/auth";

export default function Wishlist() {
  const { wishlist, toggleWish } = useAuth();
  const [, force] = useState(0);
  const w = wishlist();
  const items = [...hotels.map((h) => ({ id: h.id, title: h.name, sub: `${h.city} · per night`, price: h.price, im: img(h.img, 500), href: `/hotels/${h.id}` })),
    ...packages.map((p) => ({ id: p.slug, title: p.title, sub: `${p.days} days · ${p.dest}`, price: p.price, im: img(p.img, 500), href: p.kind === "Holiday" ? `/holidays/${p.slug}` : `/hajj-umrah/${p.slug}` }))].filter((i) => w.includes(i.id));
  return items.length === 0 ? (
    <Card className="py-12 text-center"><Heart className="mx-auto h-10 w-10 text-slate-300" /><p className="mt-3 text-sm text-slate-500">Your wishlist is empty. Tap the heart on any hotel or package to save it.</p><Link href="/holidays" className="mt-4 inline-block font-bold text-brand">Explore holidays</Link></Card>
  ) : (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((i) => (
        <div key={i.id} className="overflow-hidden rounded-2xl bg-white">
          <img src={i.im} alt={i.title} className="h-36 w-full object-cover" />
          <div className="p-4"><Link href={i.href} className="block font-extrabold hover:text-brand">{i.title}</Link><span className="text-xs text-slate-500">{i.sub}</span>
            <div className="mt-3 flex items-center justify-between"><b className="text-brand">{bdt(i.price)}</b><button onClick={() => { toggleWish(i.id); force((n) => n + 1); }} className="text-sm font-bold text-red-600">Remove</button></div></div>
        </div>
      ))}
    </div>
  );
}
