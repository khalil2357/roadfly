"use client";
import { Briefcase, Gift, LayoutDashboard, Mail, Package, Users } from "lucide-react";
import DashShell from "@/components/DashShell";

const links = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Bookings", href: "/admin/bookings", icon: Briefcase },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Packages", href: "/admin/packages", icon: Package },
  { label: "Offers", href: "/admin/offers", icon: Gift },
  { label: "Messages", href: "/admin/messages", icon: Mail },
];
export default function Layout({ children }: { children: React.ReactNode }) {
  return <DashShell role="admin" links={links} title="Admin Panel">{children}</DashShell>;
}
