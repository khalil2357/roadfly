import Link from "next/link";
import { ArrowRight } from "lucide-react";

const q = "?auto=format&fit=crop&w=700&q=70";
const dests = [
  { name: "Dubai", img: "photo-1512453979798-5ea266f8880c", to: "DXB" },
  { name: "Thailand", img: "photo-1528181304800-259b08848526", to: "BKK" },
  { name: "Malaysia", img: "photo-1596422846543-75c6fc197f07", to: "KUL" },
  { name: "Turkey", img: "photo-1541432901042-2d8bd64b4a9b", to: "IST" },
];

export default function Destinations() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Popular destinations</h2>
        <Link href="/flights" className="flex items-center gap-1 text-sm font-bold text-brand">View all <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {dests.map((d) => (
          <Link key={d.name} href={`/flights?from=DAC&to=${d.to}&date=${new Date(Date.now() + 21 * 864e5).toISOString().slice(0, 10)}&trip=oneway&pax=1&cls=Economy`} className="group relative block h-44 overflow-hidden rounded-2xl shadow-md sm:h-60">
            <img src={`https://images.unsplash.com/${d.img}${q}`} alt={d.name} loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 pt-10 sm:p-4">
              <span className="text-xl font-extrabold text-white sm:text-3xl">{d.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
