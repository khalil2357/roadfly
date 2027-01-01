import Link from "next/link";
import { btnPrimary, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <div className="text-7xl font-extrabold text-brand">404</div>
      <h1 className="mt-3 text-2xl font-extrabold">This page has flown away</h1>
      <p className="mt-2 text-slate-500">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className={`${btnPrimary} mt-6`}>Back to home</Link>
    </Container>
  );
}
