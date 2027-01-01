import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import HotelBook from "@/components/HotelBook";
import { Container, Stars } from "@/components/ui";
import { hotels } from "@/lib/content";
import { img } from "@/lib/img";

export function generateStaticParams() { return hotels.map((h) => ({ id: h.id })); }

export default async function HotelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const h = hotels.find((x) => x.id === id);
  if (!h) notFound();
  const gallery = [h.img, "hotel1", "hotel3", "pool"] as const;
  return (
    <Container className="py-8">
      <Stars n={h.stars} rating={h.rating} />
      <h1 className="mt-1 text-2xl font-extrabold sm:text-4xl">{h.name}</h1>
      <p className="text-slate-500">{h.city}, {h.country} · {h.reviews.toLocaleString()} reviews</p>
      <div className="mt-5 grid gap-2 sm:grid-cols-4 sm:grid-rows-2 sm:h-[420px]">
        <img src={img(gallery[0], 1200)} alt={h.name} className="h-64 w-full rounded-2xl object-cover sm:col-span-2 sm:row-span-2 sm:h-full" />
        {gallery.slice(1).map((g, i) => <img key={i} src={img(g, 600)} alt="" loading="lazy" className={`hidden h-full w-full rounded-2xl object-cover sm:block ${i === 2 ? "sm:col-span-2" : ""}`} />)}
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="text-xl font-extrabold">About this property</h2>
          <p className="mt-2 leading-relaxed text-slate-600">{h.desc}</p>
          <h2 className="mt-8 text-xl font-extrabold">Amenities</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">{h.amenities.map((a) => <li key={a} className="flex items-center gap-2 text-sm font-semibold"><Check className="h-4 w-4 text-green-600" />{a}</li>)}</ul>
          <h2 className="mt-8 text-xl font-extrabold">Policies</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600"><li>Check-in from 2:00 PM, check-out until 12:00 PM</li><li>Free cancellation up to 48 hours before check-in</li><li>Valid ID required at check-in</li></ul>
        </div>
        <HotelBook hotel={h} />
      </div>
    </Container>
  );
}
