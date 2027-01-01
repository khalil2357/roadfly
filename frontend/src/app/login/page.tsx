"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import GoogleButton from "@/components/GoogleButton";
import { btnPrimary, Field, inputCls } from "@/components/ui";
import { useAuth } from "@/lib/auth";

function Form() {
  const { login } = useAuth();
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [err, setErr] = useState("");
  const go = () => router.push(next || "/dashboard");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = login(email, pw);
    if (r) return setErr(r);
    const admin = email.trim().toLowerCase() === "admin@roadfly.com";
    router.push(next || (admin ? "/admin" : "/dashboard"));
  };
  return (
    <AuthShell title="Welcome back" sub="Sign in to manage your trips and bookings.">
      <GoogleButton onDone={go} />
      <div className="my-5 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200" /> or sign in with email <span className="h-px flex-1 bg-slate-200" /></div>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email"><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} placeholder="you@example.com" /></Field>
        <Field label="Password"><input type="password" required value={pw} onChange={(e) => setPw(e.target.value)} className={inputCls} placeholder="••••••••" /></Field>
        <div className="flex justify-end text-xs"><Link href="/forgot-password" className="font-bold text-brand">Forgot password?</Link></div>
        {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600">{err}</p>}
        <button className={`${btnPrimary} w-full`}>Sign in</button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">New to RoadFly? <Link href="/register" className="font-bold text-brand">Create an account</Link></p>
      <div className="mt-5 rounded-lg bg-sky-50 p-3 text-xs text-slate-600">
        <b>Demo accounts</b><br />User: user@roadfly.com / user1234<br />Admin: admin@roadfly.com / admin123
      </div>
    </AuthShell>
  );
}
export default function LoginPage() { return <Suspense><Form /></Suspense>; }
