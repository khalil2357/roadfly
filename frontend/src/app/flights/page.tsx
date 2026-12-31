import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FlightResults from "@/components/FlightResults";

export const metadata = { title: "Flight results – Roadfly" };

export default function Flights() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Suspense fallback={<p className="p-10 text-center">Loading flights…</p>}>
          <FlightResults />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
