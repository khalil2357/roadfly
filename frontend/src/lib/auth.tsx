"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

/* Client-side demo auth (localStorage). Replace with a real backend before production. */
export type User = {
  id: string; name: string; email: string; password?: string; phone?: string; role: "user" | "admin";
  provider: "email" | "google"; avatar?: string; createdAt: string; status: "active" | "blocked";
  dob?: string; gender?: string; nationality?: string; passport?: string; address?: string; wallet: number;
};
export type Booking = {
  id: string; pnr: string; userId: string; type: "Flight" | "Hotel" | "Bus" | "Holiday" | "Umrah" | "eSIM" | "Visa";
  title: string; detail: string; date: string; amount: number; status: "Confirmed" | "Pending" | "Cancelled" | "Completed"; createdAt: string;
};
export type Traveller = { id: string; userId: string; name: string; type: string; dob: string; passport: string; nationality: string };

const K = { users: "rf_users", session: "rf_session", bookings: "rf_bookings", travellers: "rf_travellers", wish: "rf_wish", msgs: "rf_messages" };
const read = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };
const write = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v));
export const uid = () => Math.random().toString(36).slice(2, 10);
export const pnr = () => Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");

const seedUsers: User[] = [
  { id: "u-admin", name: "RoadFly Admin", email: "admin@roadfly.com", password: "admin123", role: "admin", provider: "email", createdAt: "2026-01-05", status: "active", wallet: 0, phone: "01700000000" },
  { id: "u-demo", name: "Demo Traveller", email: "user@roadfly.com", password: "user1234", role: "user", provider: "email", createdAt: "2026-06-12", status: "active", wallet: 2500, phone: "01711111111", nationality: "Bangladeshi", gender: "Male", dob: "1994-04-18" },
  { id: "u-2", name: "Nusrat Jahan", email: "nusrat@example.com", password: "pass1234", role: "user", provider: "email", createdAt: "2026-08-03", status: "active", wallet: 0, phone: "01822222222" },
  { id: "u-3", name: "Md. Kamal Hossain", email: "kamal@example.com", role: "user", provider: "google", createdAt: "2026-09-21", status: "active", wallet: 800 },
  { id: "u-4", name: "Farhana Akter", email: "farhana@example.com", password: "pass1234", role: "user", provider: "email", createdAt: "2026-10-10", status: "blocked", wallet: 0 },
];
const sb = (id: string, userId: string, type: Booking["type"], title: string, detail: string, date: string, amount: number, status: Booking["status"], c: string): Booking =>
  ({ id, pnr: pnr(), userId, type, title, detail, date, amount, status, createdAt: c });
const seedBookings = (): Booking[] => [
  sb("b1", "u-demo", "Flight", "Dhaka (DAC) → Dubai (DXB)", "Emirates EK583 · 1 traveller · Economy", "2027-02-14", 38600, "Confirmed", "2027-01-02"),
  sb("b2", "u-demo", "Hotel", "Sea Pearl Beach Resort", "Cox's Bazar · 2 nights · 2 guests", "2027-01-20", 29000, "Confirmed", "2026-12-28"),
  sb("b3", "u-demo", "Umrah", "Umrah Standard – 9 Days", "Makkah & Madinah · 2 pilgrims", "2027-03-05", 330000, "Pending", "2026-12-20"),
  sb("b4", "u-demo", "Bus", "Dhaka → Sylhet", "Hanif Enterprise · Seat B4, B5", "2026-11-12", 2600, "Completed", "2026-11-08"),
  sb("b5", "u-2", "Holiday", "Maldives Island Escape", "5 days · 2 travellers", "2027-04-10", 270000, "Confirmed", "2026-12-30"),
  sb("b6", "u-3", "Flight", "Dhaka (DAC) → Jeddah (JED)", "Saudia SV805 · Economy", "2027-03-02", 64200, "Confirmed", "2027-01-01"),
  sb("b7", "u-2", "eSIM", "Thailand eSIM – 3 GB", "15 days", "2027-01-18", 950, "Completed", "2026-12-29"),
  sb("b8", "u-4", "Visa", "Singapore tourist visa", "1 applicant", "2026-12-15", 9500, "Cancelled", "2026-12-01"),
];

type Ctx = {
  user: User | null; ready: boolean;
  login: (email: string, password: string) => string | null;
  register: (name: string, email: string, password: string, phone?: string) => string | null;
  googleLogin: (p: { name: string; email: string; avatar?: string }) => void;
  logout: () => void; update: (patch: Partial<User>) => void;
  users: () => User[]; setUsers: (u: User[]) => void;
  bookings: () => Booking[]; addBooking: (b: Omit<Booking, "id" | "pnr" | "createdAt" | "userId">) => Booking; setBookings: (b: Booking[]) => void;
  travellers: () => Traveller[]; setTravellers: (t: Traveller[]) => void;
  wishlist: () => string[]; toggleWish: (id: string) => void;
  messages: () => { id: string; name: string; email: string; subject: string; message: string; date: string }[]; addMessage: (m: { name: string; email: string; subject: string; message: string }) => void;
};
const AuthCtx = createContext<Ctx | null>(null);
export const useAuth = () => { const c = useContext(AuthCtx); if (!c) throw new Error("AuthProvider missing"); return c; };

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  const users = useCallback(() => read<User[]>(K.users, []), []);
  const setUsers = useCallback((u: User[]) => write(K.users, u), []);

  useEffect(() => {
    if (!localStorage.getItem(K.users)) write(K.users, seedUsers);
    if (!localStorage.getItem(K.bookings)) write(K.bookings, seedBookings());
    const sid = read<string | null>(K.session, null);
    setUser(sid ? users().find((u) => u.id === sid) ?? null : null);
    setReady(true);
  }, [users]);

  const start = (u: User) => { write(K.session, u.id); setUser(u); };

  const ctx: Ctx = {
    user, ready, users, setUsers,
    login: (email, password) => {
      const u = users().find((x) => x.email.toLowerCase() === email.trim().toLowerCase());
      if (!u || u.password !== password) return "Incorrect email or password.";
      if (u.status === "blocked") return "This account has been blocked. Contact support.";
      start(u); return null;
    },
    register: (name, email, password, phone) => {
      if (users().some((x) => x.email.toLowerCase() === email.trim().toLowerCase())) return "An account with this email already exists.";
      const u: User = { id: uid(), name, email: email.trim(), password, phone, role: "user", provider: "email", createdAt: new Date().toISOString().slice(0, 10), status: "active", wallet: 0 };
      setUsers([...users(), u]); start(u); return null;
    },
    googleLogin: ({ name, email, avatar }) => {
      const all = users();
      let u = all.find((x) => x.email.toLowerCase() === email.toLowerCase());
      if (!u) { u = { id: uid(), name, email, avatar, role: "user", provider: "google", createdAt: new Date().toISOString().slice(0, 10), status: "active", wallet: 0 }; setUsers([...all, u]); }
      start(u);
    },
    logout: () => { localStorage.removeItem(K.session); setUser(null); },
    update: (patch) => {
      if (!user) return;
      const next = { ...user, ...patch };
      setUsers(users().map((x) => (x.id === user.id ? next : x))); setUser(next);
    },
    bookings: () => read<Booking[]>(K.bookings, []),
    setBookings: (b) => write(K.bookings, b),
    addBooking: (b) => {
      const nb: Booking = { ...b, id: uid(), pnr: pnr(), userId: user?.id ?? "guest", createdAt: new Date().toISOString().slice(0, 10) };
      write(K.bookings, [nb, ...read<Booking[]>(K.bookings, [])]); return nb;
    },
    travellers: () => read<Traveller[]>(K.travellers, []),
    setTravellers: (t) => write(K.travellers, t),
    wishlist: () => read<string[]>(K.wish, []),
    toggleWish: (id) => { const w = read<string[]>(K.wish, []); write(K.wish, w.includes(id) ? w.filter((x) => x !== id) : [...w, id]); },
    messages: () => read(K.msgs, []),
    addMessage: (m) => write(K.msgs, [{ ...m, id: uid(), date: new Date().toISOString().slice(0, 10) }, ...read<unknown[]>(K.msgs, [])]),
  };
  return <AuthCtx.Provider value={ctx}>{children}</AuthCtx.Provider>;
}
