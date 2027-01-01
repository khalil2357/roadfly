import { notFound } from "next/navigation";
import PackageDetail from "@/components/PackageDetail";
import { packages } from "@/lib/content";

const list = packages.filter((p) => p.kind === "Holiday");
export function generateStaticParams() { return list.map((p) => ({ slug: p.slug })); }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = list.find((x) => x.slug === slug);
  if (!p) notFound();
  return <PackageDetail p={p} />;
}
