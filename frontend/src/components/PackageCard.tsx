import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { bdt, Pkg } from "@/lib/content";
import { img } from "@/lib/img";

export const pkgHref = (p: Pkg) => (p.kind === "Holiday" ? `/holidays/${p.slug}` : `/hajj-umrah/${p.slug}`);

export default function PackageCard({ p }: { p: Pkg }) {
  return (
    <Link href={pkgHref(p)} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300">
      <div className="relative h-48 overflow-hidden">
        <img src={img(p.img, 700)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy">{p.kind}</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-extrabold leading-snug group-hover:text-brand">{p.title}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin className="h-3.5 w-3.5" />{p.dest}<Clock className="ml-2 h-3.5 w-3.5" />{p.days} days</p>
        <ul className="mt-3 space-y-1 text-sm text-slate-600">{p.highlights.slice(0, 3).map((h) => <li key={h}>• {h}</li>)}</ul>
        <div className="mt-auto flex items-end justify-between pt-4"><div><div className="text-xs text-slate-500">Starting from</div><div className="text-xl font-extrabold text-brand">{bdt(p.price)}</div></div><span className="rounded-lg bg-navy px-4 py-2 text-sm font-bold text-white">View details</span></div>
      </div>
    </Link>
  );
}
