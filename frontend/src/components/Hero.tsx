"use client";
import { useState } from "react";
import { BedDouble, Bus, Landmark, Plane, Smartphone } from "lucide-react";
import { useRouter } from "next/navigation";
import SearchForm from "./SearchForm";
import { BusForm, HotelForm } from "./ServiceForms";

const tabs = [["Flights", Plane], ["Hotels", BedDouble], ["Bus", Bus], ["eSIM", Smartphone], ["Hajj & Umrah", Landmark]] as const;

export default function Hero() {
  const [active, setActive] = useState("Flights");
  const router = useRouter();
  const go = (name: string) => { if (name === "eSIM") router.push("/esim"); else if (name === "Hajj & Umrah") router.push("/hajj-umrah"); else setActive(name); };
  return (
    <section className="relative z-20 lg:flex lg:flex-col lg:justify-center lg:min-h-[calc((100svh-60px)/2)]">
      <div className="absolute inset-0 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?auto=format&fit=crop&w=1920&q=70" alt=""
          className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/0 to-white/40" />
      </div>
      <div className="relative mx-auto max-w-[1440px] px-4 pb-6 pt-[92px] sm:px-6 lg:w-full lg:pb-4 lg:pt-[76px]">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
            Your journey starts{" "}
            <span className="text-brand">here.</span>
          </h1>
        </div>
        <div className="mt-8 flex flex-wrap text-sm font-normal sm:mt-10 lg:mt-5 sm:text-[15px]">
          {tabs.map(([name, Icon]) => (
            <button key={name} onClick={() => go(name)}
              className={`flex items-center gap-2 rounded-t-xl px-4 py-3 sm:px-6 ${active === name ? "bg-white text-navy" : "bg-white/40 text-navy/80 backdrop-blur hover:bg-white/70"}`}>
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />{name}
            </button>
          ))}
        </div>
        {active === "Hotels" ? <HotelForm /> : active === "Bus" ? <BusForm /> : <SearchForm />}
      </div>
    </section>
  );
}
