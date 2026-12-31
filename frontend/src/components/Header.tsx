"use client";
import { useState } from "react";
import { ChevronDown, Menu, User, X } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";
import Flag from "./Flag";

const links = ["Flights", "Hotels", "Bus", "eSIM", "Hajj & Umrah"];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-4 sm:px-6">
        <Link href="/"><Logo tag="A Brand of AGI" /></Link>
        <nav className="hidden items-center gap-8 text-[17px] font-bold xl:flex">
          {links.map((l) => <a key={l} href="#" className="hover:text-brand">{l}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden items-center gap-2 border-x border-navy/30 px-4 text-sm font-bold sm:flex">
            <Flag /> BDT <ChevronDown className="h-4 w-4" />
          </button>
          <button className="flex items-center gap-2 rounded-lg border-2 border-navy px-3 py-1.5 text-sm font-bold hover:bg-navy hover:text-white sm:px-5 sm:py-2">
            <User className="h-4 w-4" /> <span className="hidden sm:inline">Sign in</span>
          </button>
          <button aria-label="Menu" className="xl:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-2 xl:hidden">
          {links.map((l) => <a key={l} href="#" className="block py-3 font-bold">{l}</a>)}
          <div className="flex items-center gap-2 border-t py-3 text-sm font-bold sm:hidden"><Flag /> BDT</div>
        </nav>
      )}
    </header>
  );
}
