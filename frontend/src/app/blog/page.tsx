import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { posts } from "@/lib/content";
import { img } from "@/lib/img";

export const metadata = { title: "Travel Blog" };

export default function BlogPage() {
  return (
    <>
      <PageHero title="RoadFly travel blog" subtitle="Guides, tips and stories to plan smarter trips." image={img("mountain", 1400)} />
      <Container className="py-12"><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300">
            <img src={img(p.img, 700)} alt={p.title} loading="lazy" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="p-5"><span className="text-xs font-bold text-brand">{p.tag.toUpperCase()} · {p.date}</span><h2 className="mt-2 text-lg font-extrabold group-hover:text-brand">{p.title}</h2><p className="mt-2 text-sm text-slate-600">{p.excerpt}</p></div>
          </Link>
        ))}
      </div></Container>
    </>
  );
}
