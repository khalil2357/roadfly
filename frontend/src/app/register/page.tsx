"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import GoogleButton from "@/components/GoogleButton";
import { btnPrimary, Field, inputCls } from "@/components/ui";
import { useAuth } from "@/lib/auth";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", phone: "", pw: "", pw2: "" });
  const [err, setErr] = useState("");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (f.pw.length < 6) return setErr("Password must be at least 6 characters.");
    if (f.pw !== f.pw2) return setErr("Passwords do not match.");
    const r = register(f.name, f.email, f.pw, f.phone);
    if (r) return setErr(r);
    router.push("/dashboard");
  };
  return (
    <AuthShell title="Create your account" sub="Join RoadFly to book faster and track every trip.">
      <GoogleButton text="signup_with" onDone={() => router.push("/dashboard")} />
      <div className="my-5 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200" /> or sign up with email <span className="h-px flex-1 bg-slate-200" /></div>
      <form onSubmit={submit} className="space-y-3">
        <Field label="Full name"><input required value={f.name} onChange={set("name")} className={inputCls} /></Field>
        <Field label="Email"><input type="email" required value={f.email} onChange={set("email")} className={inputCls} /></Field>
        <Field label="Mobile number"><input type="tel" value={f.phone} onChange={set("phone")} className={inputCls} placeholder="01XXXXXXXXX" /></Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Password"><input type="password" required value={f.pw} onChange={set("pw")} className={inputCls} /></Field>
          <Field label="Confirm password"><input type="password" required value={f.pw2} onChange={set("pw2")} className={inputCls} /></Field>
        </div>
        {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600">{err}</p>}
        <button className={`${btnPrimary} w-full`}>Create account</button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">Already have an account? <Link href="/login" className="font-bold text-brand">Sign in</Link></p>
    </AuthShell>
  );
}
