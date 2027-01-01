import { Container } from "@/components/ui";

export const metadata = { title: "Terms & Conditions" };

const sections: [string, string][] = [["1. Acceptance of terms","By using RoadFly you agree to these terms. If you do not agree, please do not use the website or services."],["2. Bookings","All bookings are subject to availability and confirmation by the airline, hotel or service provider. Fares and prices may change until payment is completed."],["3. Payments","Payments are processed through secure gateways. You are responsible for providing accurate traveller and payment information."],["4. Changes & cancellations","Changes and cancellations follow the rules of the airline or provider plus any RoadFly service fee, as shown at booking."],["5. Travel documents","Travellers are responsible for valid passports, visas and health documents required for their journey."],["6. Liability","RoadFly acts as an intermediary and is not liable for acts, delays or omissions of airlines, hotels and other suppliers beyond what the law requires."]];

export default function Page() {
  return (
    <Container className="max-w-3xl py-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Terms & Conditions</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 1 January 2027</p>
      <div className="mt-8 space-y-6">{sections.map(([h, t]) => <section key={h}><h2 className="text-xl font-extrabold">{h}</h2><p className="mt-2 leading-relaxed text-slate-600">{t}</p></section>)}</div>
    </Container>
  );
}
