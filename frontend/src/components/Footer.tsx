import Link from "next/link";
import SocialIcons from "./SocialIcons";
import { Mail, MapPin, Phone } from "lucide-react";

const cols: [string, [string, string][]][] = [
  ["Services", [["Flights", "/flights"], ["Hotels", "/hotels"], ["Bus", "/bus"], ["Holidays", "/holidays"], ["Visa", "/visa"], ["eSIM", "/esim"], ["Hajj & Umrah", "/hajj-umrah"]]],
  ["Company", [["About Us", "/about"], ["Offers", "/offers"], ["Blog", "/blog"], ["Contact Us", "/contact"], ["Manage Booking", "/manage-booking"]]],
  ["Support", [["Help Center", "/faq"], ["Terms & Conditions", "/terms"], ["Privacy Policy", "/privacy"], ["Refund Policy", "/refund-policy"]]],
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
        <div>
          <img src="/logo-white.png" alt="RoadFly" className="h-10 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">Book flights, hotels, buses, holidays, visas, eSIMs and Hajj & Umrah packages in one place. A brand of Asad Group of Industries.</p>
          <div className="mt-5 flex gap-3">
            <SocialIcons />
          </div>
        </div>
        {cols.map(([t, links]) => (
          <div key={t}>
            <h3 className="mb-4 font-bold">{t}</h3>
            <ul className="space-y-2 text-sm text-white/70">
              {links.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>)}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="mb-4 font-bold">Contact</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /> House 12, Road 5, Gulshan-1, Dhaka 1212</li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0" /> 09613-000000 (24/7)</li>
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0" /> support@roadfly.com</li>
          </ul>
          <p className="mt-5 text-xs text-white/50">We accept Visa · Mastercard · bKash · Nagad · Rocket</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/60">© 2027 RoadFly. A Brand of Asad Group of Industries. All rights reserved.</div>
    </footer>
  );
}
