"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart, MapPin } from "lucide-react";
import { Stars } from "./ui";
import { bdt, Hotel } from "@/lib/content";
import { img } from "@/lib/img";
import { useAuth } from "@/lib/auth";

export default function HotelCard({ h, nights = 1 }: { h: Hotel; nights?: number }) {
  const { wishlist, toggleWish } = useAuth();
  const [, f] = useState(0);
  const on = wishlist().includes(h.id);
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300 sm:flex">
      <div className="relative h-48 sm:h-auto sm:w-64 sm:shrink-0">
        <img src={img(h.img, 600)} alt={h.name} loading="lazy" className="h-full w-full object-cover" />
        <button aria-label="Save" onClick={() => { toggleWish(h.id); f((n) => n + 1); }} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow"><Heart className={`h-5 w-5 ${on ? "fill-red-500 text-red-500" : ""}`} /></button>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:flex-row">
        <div>
          <Stars n={h.stars} rating={h.rating} />
          <Link href={`/hotels/${h.id}`} className="mt-1 block text-lg font-extrabold hover:text-brand">{h.name}</Link>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin className="h-3.5 w-3.5" /> {h.city}, {h.country} · {h.reviews.toLocaleString()} reviews</p>
          <div className="mt-3 flex flex-wrap gap-1.5">{h.amenities.slice(0, 4).map((a) => <span key={a} className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-brand">{a}</span>)}</div>
        </div>
        <div className="flex items-end justify-between gap-2 sm:flex-col sm:items-end">
          <div className="text-right"><div className="text-xs text-slate-500">per night</div><div className="text-xl font-extrabold text-brand">{bdt(h.price)}</div>{nights > 1 && <div className="text-xs text-slate-500">{bdt(h.price * nights)} for {nights} nights</div>}</div>
          <Link href={`/hotels/${h.id}`} className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-blue-700">View deal</Link>
        </div>
      </div>
    </div>
  );
}
