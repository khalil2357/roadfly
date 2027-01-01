import { Container } from "@/components/ui";

export const metadata = { title: "Refund Policy" };

const sections: [string, string][] = [["Flights","Refunds follow the fare rules of the airline. Non-refundable fares may only return taxes. Processing takes 7 to 14 working days after airline approval."],["Hotels","Free cancellation applies where shown. Otherwise the hotel cancellation policy and any RoadFly fee apply."],["Hajj & Umrah and holidays","Cancellations are charged based on how close to departure you cancel, plus any non-recoverable supplier costs. Details are shown on each package."],["Bus, eSIM and visa","Bus tickets can be cancelled up to 6 hours before departure. Activated eSIMs and submitted visa applications are non-refundable."],["How to request","Go to Manage Booking or your dashboard, or contact support with your booking reference."]];

export default function Page() {
  return (
    <Container className="max-w-3xl py-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Refund Policy</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 1 January 2027</p>
      <div className="mt-8 space-y-6">{sections.map(([h, t]) => <section key={h}><h2 className="text-xl font-extrabold">{h}</h2><p className="mt-2 leading-relaxed text-slate-600">{t}</p></section>)}</div>
    </Container>
  );
}
