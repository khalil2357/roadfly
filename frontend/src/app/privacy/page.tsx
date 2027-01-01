import { Container } from "@/components/ui";

export const metadata = { title: "Privacy Policy" };

const sections: [string, string][] = [["Information we collect","We collect details you provide such as name, contact information, passport details for bookings, and technical data such as device and usage information."],["How we use it","To process bookings, provide support, send confirmations, prevent fraud and improve our services. With your consent we may send offers."],["Sharing","We share information only with airlines, hotels and partners needed to fulfil your booking, and with authorities where legally required."],["Security","We use encryption and access controls to protect your data. No online service can guarantee absolute security."],["Your rights","You may access, correct or delete your personal data by contacting support@roadfly.com."]];

export default function Page() {
  return (
    <Container className="max-w-3xl py-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 1 January 2027</p>
      <div className="mt-8 space-y-6">{sections.map(([h, t]) => <section key={h}><h2 className="text-xl font-extrabold">{h}</h2><p className="mt-2 leading-relaxed text-slate-600">{t}</p></section>)}</div>
    </Container>
  );
}
