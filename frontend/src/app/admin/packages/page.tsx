"use client";
import Link from "next/link";
import { Card } from "@/components/DashShell";
import { bdt, hotels, packages } from "@/lib/content";

export default function AdminPackages() {
  return (
    <div className="space-y-5">
      <Card>
        <h2 className="mb-3 font-extrabold">Hajj, Umrah & Holiday packages ({packages.length})</h2>
        <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500"><tr>{["Package", "Type", "Destination", "Days", "Price", ""].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">{packages.map((p) => (
            <tr key={p.slug}><td className="px-3 py-3 font-bold">{p.title}</td><td className="px-3 py-3">{p.kind}</td><td className="px-3 py-3">{p.dest}</td><td className="px-3 py-3">{p.days}</td><td className="px-3 py-3 font-bold">{bdt(p.price)}</td>
              <td className="px-3 py-3 text-right"><Link href={p.kind === "Holiday" ? `/holidays/${p.slug}` : `/hajj-umrah/${p.slug}`} className="text-xs font-bold text-brand">View</Link></td></tr>))}</tbody>
        </table></div>
      </Card>
      <Card>
        <h2 className="mb-3 font-extrabold">Hotels ({hotels.length})</h2>
        <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500"><tr>{["Hotel", "City", "Stars", "Rating", "Price / night", ""].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">{hotels.map((h) => (
            <tr key={h.id}><td className="px-3 py-3 font-bold">{h.name}</td><td className="px-3 py-3">{h.city}</td><td className="px-3 py-3">{h.stars}★</td><td className="px-3 py-3">{h.rating}</td><td className="px-3 py-3 font-bold">{bdt(h.price)}</td>
              <td className="px-3 py-3 text-right"><Link href={`/hotels/${h.id}`} className="text-xs font-bold text-brand">View</Link></td></tr>))}</tbody>
        </table></div>
      </Card>
    </div>
  );
}
