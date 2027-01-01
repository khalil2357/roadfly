export type Airport = { code: string; city: string; name: string; country: string };

export const airports: Airport[] = [
  { code: "DAC", city: "Dhaka", name: "Hazrat Shahjalal Intl", country: "Bangladesh" },
  { code: "CGP", city: "Chattogram", name: "Shah Amanat Intl", country: "Bangladesh" },
  { code: "ZYL", city: "Sylhet", name: "Osmani Intl", country: "Bangladesh" },
  { code: "CXB", city: "Cox's Bazar", name: "Cox's Bazar Airport", country: "Bangladesh" },
  { code: "CAN", city: "Guangzhou", name: "Baiyun Intl", country: "China" },
  { code: "DXB", city: "Dubai", name: "Dubai Intl", country: "UAE" },
  { code: "BKK", city: "Bangkok", name: "Suvarnabhumi", country: "Thailand" },
  { code: "KUL", city: "Kuala Lumpur", name: "Kuala Lumpur Intl", country: "Malaysia" },
  { code: "IST", city: "Istanbul", name: "Istanbul Airport", country: "Turkey" },
  { code: "JED", city: "Jeddah", name: "King Abdulaziz Intl", country: "Saudi Arabia" },
  { code: "MED", city: "Madinah", name: "Prince Mohammad Intl", country: "Saudi Arabia" },
  { code: "SIN", city: "Singapore", name: "Changi", country: "Singapore" },
  { code: "DOH", city: "Doha", name: "Hamad Intl", country: "Qatar" },
  { code: "LHR", city: "London", name: "Heathrow", country: "United Kingdom" },
  { code: "DEL", city: "Delhi", name: "Indira Gandhi Intl", country: "India" },
  { code: "CCU", city: "Kolkata", name: "Netaji Subhas Chandra Bose Intl", country: "India" },
];

export const getAirport = (code: string) => airports.find((a) => a.code === code);

export const classes = ["Economy", "Premium Economy", "Business", "First"] as const;

const airlines = [
  { name: "Biman Bangladesh", color: "#0a7a3d" },
  { name: "US-Bangla Airlines", color: "#c8102e" },
  { name: "Emirates", color: "#d71921" },
  { name: "Qatar Airways", color: "#5c0632" },
  { name: "Turkish Airlines", color: "#e81932" },
  { name: "Malaysia Airlines", color: "#0b3a8c" },
  { name: "Thai Airways", color: "#5b2a86" },
  { name: "China Southern", color: "#0072bc" },
];

export type Flight = {
  id: string; airline: string; color: string; no: string;
  dep: string; arr: string; depMin: number; durMin: number;
  stops: number; price: number; from: string; to: string; currency?: string; date?: string;
};

const seed = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
};

const fmt = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export function searchFlights(from: string, to: string, date: string, cls: string, pax: number): Flight[] {
  const r = seed(`${from}${to}${date}`);
  const mult = { Economy: 1, "Premium Economy": 1.5, Business: 2.8, First: 4.5 }[cls] ?? 1;
  const base = 9000 + Math.floor(r() * 30000);
  return Array.from({ length: 9 }, (_, i) => {
    const a = airlines[Math.floor(r() * airlines.length)];
    const depMin = Math.floor(r() * 24 * 4) * 15;
    const stops = r() < 0.5 ? 0 : r() < 0.7 ? 1 : 2;
    const durMin = 150 + Math.floor(r() * 300) + stops * 120;
    return {
      id: `${i}`, airline: a.name, color: a.color,
      no: `${a.name.slice(0, 2).toUpperCase()}${100 + Math.floor(r() * 900)}`,
      dep: fmt(depMin), arr: fmt(depMin + durMin), depMin, durMin, stops,
      price: Math.round((base * mult * (1 + stops * -0.08) * (0.8 + r() * 0.6) * pax) / 50) * 50,
      from, to,
    };
  }).sort((x, y) => x.price - y.price);
}

const palette = ["#0b63e5", "#0a7a3d", "#c8102e", "#5c0632", "#e81932", "#0b3a8c", "#5b2a86", "#0072bc"];
export type FlightSearch = { flights: Flight[]; source: "live" | "demo" };

/** Live search through the /api/flights Pages Function (Amadeus); falls back to demo data. */
export async function fetchFlights(p: { from: string; to: string; date: string; ret?: string; cls: string; pax: number }): Promise<FlightSearch> {
  try {
    const q = new URLSearchParams({ from: p.from, to: p.to, date: p.date, cls: p.cls, pax: String(p.pax) });
    if (p.ret) q.set("ret", p.ret);
    const r = await fetch(`/api/flights?${q}`);
    if (r.ok && (r.headers.get("content-type") || "").includes("json")) {
      const d = await r.json();
      if (Array.isArray(d.flights) && d.flights.length) {
        return { source: "live", flights: d.flights.map((f: Flight & { code?: string }, i: number) => ({ ...f, color: palette[i % palette.length] })) };
      }
    }
  } catch { /* fall through to demo */ }
  return { source: "demo", flights: searchFlights(p.from, p.to, p.date, p.cls, p.pax) };
}
