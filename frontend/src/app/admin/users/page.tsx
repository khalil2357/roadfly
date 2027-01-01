"use client";
import { useState } from "react";
import { Card, StatusBadge } from "@/components/DashShell";
import { inputCls } from "@/components/ui";
import { useAuth } from "@/lib/auth";

export default function AdminUsers() {
  const { users, setUsers, user: me } = useAuth();
  const [q, setQ] = useState(""); const [, force] = useState(0);
  const all = users();
  const rows = all.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase()));
  const patch = (id: string, p: object) => { setUsers(all.map((u) => (u.id === id ? { ...u, ...p } : u))); force((n) => n + 1); };
  return (
    <Card>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email" className={`${inputCls} mb-4 max-w-xs`} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500"><tr>{["Name", "Email", "Sign-in", "Joined", "Role", "Status", ""].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((u) => (
              <tr key={u.id}>
                <td className="px-3 py-3 font-bold">{u.name}</td><td className="px-3 py-3">{u.email}</td>
                <td className="px-3 py-3 capitalize">{u.provider}</td><td className="px-3 py-3">{u.createdAt}</td>
                <td className="px-3 py-3"><select disabled={u.id === me?.id} value={u.role} onChange={(e) => patch(u.id, { role: e.target.value })} className="rounded-lg border border-slate-300 px-2 py-1 text-xs font-bold"><option value="user">user</option><option value="admin">admin</option></select></td>
                <td className="px-3 py-3"><StatusBadge s={u.status} /></td>
                <td className="px-3 py-3 text-right">{u.id !== me?.id && <button onClick={() => patch(u.id, { status: u.status === "active" ? "blocked" : "active" })} className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-bold hover:bg-slate-50">{u.status === "active" ? "Block" : "Unblock"}</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
