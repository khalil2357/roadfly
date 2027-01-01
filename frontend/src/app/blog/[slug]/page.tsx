import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui";
import { posts } from "@/lib/content";
import { img } from "@/lib/img";

export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <Container className="max-w-3xl py-10">
      <Link href="/blog" className="text-sm font-bold text-brand">← All articles</Link>
      <span className="mt-4 block text-xs font-bold text-brand">{p.tag.toUpperCase()} · {p.date}</span>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{p.title}</h1>
      <img src={img(p.img, 1200)} alt={p.title} className="mt-6 h-64 w-full rounded-2xl object-cover sm:h-96" />
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-700">{p.body.map((t, i) => <p key={i}>{t}</p>)}</div>
    </Container>
  );
}
