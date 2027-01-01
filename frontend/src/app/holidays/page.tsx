import PackageCard from "@/components/PackageCard";
import { Container, PageHero } from "@/components/ui";
import { packages } from "@/lib/content";
import { img } from "@/lib/img";

export const metadata = { title: "Holiday packages" };

export default function Page() {
  const list = packages.filter((p) => p.kind === "Holiday");
  return (
    <>
      <PageHero title="Holiday packages" subtitle="Hand-built tours to Asia, the Middle East and Bangladesh's best beaches and hills." image={img("santorini", 1400)} />
      <Container className="py-12"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <PackageCard key={p.slug} p={p} />)}</div></Container>
    </>
  );
}
