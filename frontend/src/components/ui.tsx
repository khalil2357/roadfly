"use client";
import { useState } from "react";
import { ChevronDown, Star } from "lucide-react";

export const inputCls = "h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-navy outline-none placeholder:font-normal placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/20";
export const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60";
export const btnOutline = "inline-flex items-center justify-center gap-2 rounded-lg border-2 border-navy px-6 py-2.5 text-sm font-bold transition hover:bg-navy hover:text-white";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function PageHero({ title, subtitle, image, children }: { title: string; subtitle?: string; image?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/30" />
      <Container className="relative py-12 sm:py-16">
        <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base text-white/80 sm:text-lg">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </Container>
    </section>
  );
}

export function SectionTitle({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-extrabold sm:text-3xl">{title}</h2>
        {sub && <p className="mt-1 text-sm text-slate-500 sm:text-base">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Stars({ n, rating }: { n: number; rating?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: n }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />)}
      {rating && <span className="ml-1 rounded bg-green-700 px-1.5 py-0.5 text-xs font-bold text-white">{rating}</span>}
    </span>
  );
}

export function Accordion({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
      {items.map(([q, a], i) => (
        <div key={q}>
          <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left font-bold sm:px-5">
            {q}<ChevronDown className={`h-5 w-5 shrink-0 transition ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <p className="px-4 pb-4 text-sm leading-relaxed text-slate-600 sm:px-5">{a}</p>}
        </div>
      ))}
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-xs font-bold text-slate-600">
      <span className="mb-1 block">{label}</span>{children}
    </label>
  );
}
