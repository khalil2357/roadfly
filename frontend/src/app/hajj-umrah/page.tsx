import PackageCard from "@/components/PackageCard";
import { Container, PageHero } from "@/components/ui";
import { packages } from "@/lib/content";
import { img } from "@/lib/img";

export const metadata = { title: "Hajj & Umrah packages" };

export default function Page() {
  const list = packages.filter((p) => p.kind !== "Holiday");
  return (
    <>
      <PageHero title="Hajj & Umrah packages" subtitle="Licensed, guided Hajj and Umrah packages with hotels close to the Haram." image={img("kaaba", 1400)} />
      <Container className="py-12"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <PackageCard key={p.slug} p={p} />)}</div></Container>
    </>
  );
}
