"use client";
import { Bell, Briefcase, Heart, LayoutDashboard, Users, UserCircle, Wallet } from "lucide-react";
import DashShell from "@/components/DashShell";

const links = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Bookings", href: "/dashboard/bookings", icon: Briefcase },
  { label: "Travellers", href: "/dashboard/travellers", icon: Users },
  { label: "Wallet & Coupons", href: "/dashboard/wallet", icon: Wallet },
  { label: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
  { label: "My Profile", href: "/dashboard/profile", icon: UserCircle },
];
export default function Layout({ children }: { children: React.ReactNode }) {
  void Bell;
  return <DashShell role="user" links={links} title="My Account">{children}</DashShell>;
}
