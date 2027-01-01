import { Suspense } from "react";
import FlightResults from "@/components/FlightResults";

export const metadata = { title: "Flights" };

export default function Flights() {
  return <Suspense fallback={<p className="p-10 text-center">Loading flights…</p>}><FlightResults /></Suspense>;
}
