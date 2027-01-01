"use client";
import { useState } from "react";
import { Copy, Wallet } from "lucide-react";
import { Card } from "@/components/DashShell";
import { btnPrimary, inputCls } from "@/components/ui";
import { bdt, offers } from "@/lib/content";
import { useAuth } from "@/lib/auth";

export default function WalletPage() {
  const { user, update } = useAuth();
  const [amt, setAmt] = useState("1000"); const [copied, setCopied] = useState("");
  if (!user) return null;
  return (
    <div className="space-y-5">
      <Card className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-navy to-brand text-white">
        <div className="flex items-center gap-4"><Wallet className="h-10 w-10" /><div><div className="text-sm text-white/80">Wallet balance</div><div className="text-3xl font-extrabold">{bdt(user.wallet)}</div></div></div>
        <form onSubmit={(e) => { e.preventDefault(); update({ wallet: user.wallet + Math.max(0, Number(amt) || 0) }); }} className="flex gap-2">
          <input type="number" min={100} value={amt} onChange={(e) => setAmt(e.target.value)} className={`${inputCls} w-32 text-navy`} />
          <button className="rounded-lg bg-white px-5 text-sm font-bold text-navy hover:bg-sky-50">Add money</button>
        </form>
      </Card>
      <Card>
        <h2 className="mb-3 font-extrabold">Available coupons</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {offers.map((o) => (
            <div key={o.code} className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-brand/50 bg-sky-50 p-3">
              <div className="min-w-0"><b className="block truncate text-sm">{o.title}</b><span className="text-xs text-slate-500">Valid till {o.until}</span></div>
              <button onClick={() => { navigator.clipboard?.writeText(o.code); setCopied(o.code); }} className="flex shrink-0 items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-brand"><Copy className="h-3 w-3" />{copied === o.code ? "Copied" : o.code}</button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
