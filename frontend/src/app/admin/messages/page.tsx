"use client";
import { Card } from "@/components/DashShell";
import { useAuth } from "@/lib/auth";

export default function AdminMessages() {
  const { messages } = useAuth();
  const m = messages();
  return (
    <Card>
      {m.length === 0 ? <p className="py-10 text-center text-sm text-slate-500">No messages yet. Submissions from the Contact page appear here.</p> : (
        <ul className="divide-y divide-slate-100">{m.map((x) => (
          <li key={x.id} className="py-4"><div className="flex flex-wrap justify-between gap-2"><b>{x.subject}</b><span className="text-xs text-slate-500">{x.date}</span></div>
            <div className="text-xs text-slate-500">{x.name} · {x.email}</div><p className="mt-2 text-sm">{x.message}</p></li>))}</ul>
      )}
    </Card>
  );
}
