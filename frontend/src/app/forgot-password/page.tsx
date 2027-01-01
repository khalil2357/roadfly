"use client";
import { useState } from "react";
import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import { btnPrimary, Field, inputCls } from "@/components/ui";

export default function ForgotPage() {
  const [sent, setSent] = useState(false);
  return (
    <AuthShell title="Reset your password" sub="Enter your email and we will send a reset link.">
      {sent ? (
        <p className="rounded-lg bg-green-50 p-4 text-sm font-semibold text-green-700">If an account exists for that email, a reset link is on its way.</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
          <Field label="Email"><input type="email" required className={inputCls} /></Field>
          <button className={`${btnPrimary} w-full`}>Send reset link</button>
        </form>
      )}
      <p className="mt-5 text-center text-sm"><Link href="/login" className="font-bold text-brand">Back to sign in</Link></p>
    </AuthShell>
  );
}
