import Link from "next/link";
import { img } from "@/lib/img";

export default function AuthShell({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-[calc(100svh-60px)] lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img src={img("sky", 1400)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-navy/10" />
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <h2 className="text-4xl font-extrabold">Your journey starts here.</h2>
          <p className="mt-2 text-white/80">Flights, hotels, holidays, visas and Hajj & Umrah, all in one account.</p>
        </div>
      </div>
      <div className="flex items-center justify-center bg-slate-50 px-4 py-10">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl sm:p-8">
          <Link href="/"><img src="/logo.png" alt="RoadFly" className="h-9 w-auto" /></Link>
          <h1 className="mt-6 text-2xl font-extrabold">{title}</h1>
          <p className="mt-1 text-sm text-slate-500">{sub}</p>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
