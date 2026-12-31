"use client";
import { useState } from "react";
import { BedDouble, Bus, Landmark, Plane, Smartphone } from "lucide-react";
import SearchForm from "./SearchForm";

const tabs = [
  { name: "Flights", icon: Plane }, { name: "Hotels", icon: BedDouble }, { name: "Bus", icon: Bus },
  { name: "eSIM", icon: Smartphone }, { name: "Hajj & Umrah", icon: Landmark },
];

export default function Hero() {
  const [active, setActive] = useState("Flights");
  return (
    <section className="relative z-20 lg:flex lg:flex-col lg:justify-center lg:min-h-[calc((100svh-60px)/2)]">
      <div className="absolute inset-0 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?auto=format&fit=crop&w=1920&q=70" alt=""
          className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-sky-500/30 via-white/10 to-white/60" />
      </div>
      <div className="relative mx-auto max-w-[1440px] px-4 pb-6 pt-8 sm:px-6 lg:w-full lg:pb-4 lg:pt-4">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Your journey starts{" "}
            <span className="relative inline-block">here.
              <svg className="absolute -bottom-3 -left-4 w-[110%]" viewBox="0 0 140 12" fill="none">
                <path d="M2 9 C 40 12, 90 2, 138 3" stroke="#0b63e5" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=70" alt="Airplane in flight"
            className="hidden h-28 w-64 rounded-2xl object-cover shadow-xl md:block" />
        </div>
        <div className="mt-8 flex flex-wrap text-sm font-bold sm:mt-10 lg:mt-5 sm:text-[15px]">
          {tabs.map(({ name, icon: Icon }) => (
            <button key={name} onClick={() => setActive(name)}
              className={`flex items-center gap-2 rounded-t-xl px-3 py-3 sm:px-6 sm:py-3.5 ${active === name ? "bg-navy text-white" : "bg-white/80 text-navy hover:bg-white"}`}>
              <Icon className="h-5 w-5" /><span className={active === name ? "" : "hidden sm:inline"}>{name}</span>
            </button>
          ))}
        </div>
        <SearchForm />
      </div>
    </section>
  );
}
