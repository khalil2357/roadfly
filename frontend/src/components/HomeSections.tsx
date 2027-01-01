import Link from "next/link";
import { ArrowRight, Award, BadgePercent, Headphones, ShieldCheck, Star } from "lucide-react";
import PackageCard from "./PackageCard";
import { Container, SectionTitle } from "./ui";
import { offers, packages, posts, testimonials } from "@/lib/content";
import { img } from "@/lib/img";

const more = (href: string) => <Link href={href} className="flex items-center gap-1 text-sm font-bold text-brand">View all <ArrowRight className="h-4 w-4" /></Link>;

export default function HomeSections() {
  return (
    <>
      <Container className="py-8">
        <SectionTitle title="Exclusive offers" sub="Coupons and deals you can use right now." action={more("/offers")} />
        <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {offers.slice(0, 3).map((o) => (
            <Link key={o.code} href="/offers" className="group relative h-44 w-[80%] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-auto">
              <img src={img(o.img, 700)} alt={o.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent p-4 text-white"><div className="flex h-full flex-col justify-end"><span className="w-fit rounded bg-white/20 px-2 py-0.5 text-xs font-bold">Use code {o.code}</span><b className="mt-2 leading-snug">{o.title}</b></div></div>
            </Link>
          ))}
        </div>
      </Container>

      <Container className="py-8">
        <SectionTitle title="Holiday packages" sub="Handpicked tours with flights, hotels and activities." action={more("/holidays")} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{packages.filter((p) => p.kind === "Holiday").slice(0, 3).map((p) => <PackageCard key={p.slug} p={p} />)}</div>
      </Container>

      <section className="bg-sky-50 py-12">
        <Container>
          <SectionTitle title="Why book with RoadFly" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {([[BadgePercent, "Best price promise", "Competitive fares and member-only deals."], [ShieldCheck, "Secure payments", "Bank-grade security on every transaction."], [Headphones, "24/7 support", "Real humans in Bangla and English, any time."], [Award, "Trusted brand", "Part of Asad Group of Industries."]] as const).map(([I, t, d]) => (
              <div key={t} className="rounded-2xl bg-white p-6"><span className="grid h-12 w-12 place-items-center rounded-xl bg-sky-100 text-brand"><I className="h-6 w-6" /></span><b className="mt-4 block text-lg">{t}</b><p className="mt-1 text-sm text-slate-600">{d}</p></div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-12">
        <SectionTitle title="What travellers say" />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div>
              <blockquote className="mt-3 text-sm leading-relaxed text-slate-600">“{t.text}”</blockquote>
              <figcaption className="mt-4 flex items-center gap-3"><img src={img(t.img, 120)} alt={t.name} loading="lazy" className="h-11 w-11 rounded-full object-cover" /><span><b className="block text-sm">{t.name}</b><span className="text-xs text-slate-500">{t.role}</span></span></figcaption>
            </figure>
          ))}
        </div>
      </Container>

      <Container className="pb-12">
        <SectionTitle title="From the travel blog" action={more("/blog")} />
        <div className="grid gap-5 sm:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <img src={img(p.img, 600)} alt={p.title} loading="lazy" className="h-40 w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="p-4"><span className="text-xs font-bold text-brand">{p.tag.toUpperCase()}</span><h3 className="mt-1 font-extrabold group-hover:text-brand">{p.title}</h3></div>
            </Link>
          ))}
        </div>
      </Container>

      <section className="bg-navy py-10 text-white">
        <Container className="flex flex-col items-center justify-between gap-5 md:flex-row">
          <div><h2 className="text-2xl font-extrabold">Get travel deals in your inbox</h2><p className="text-sm text-white/70">Join 100,000+ travellers. No spam, unsubscribe anytime.</p></div>
          <form className="flex w-full max-w-md gap-2" action="#"><input type="email" required placeholder="Your email address" className="h-12 min-w-0 flex-1 rounded-lg px-4 text-sm font-semibold text-navy outline-none" /><button className="rounded-lg bg-brand px-6 font-bold hover:bg-blue-700">Subscribe</button></form>
        </Container>
      </section>
    </>
  );
}
