// src/app/admin/(dashboard)/app-sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, ImageIcon, LayoutDashboard, MessageSquare } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import LogoutButton from "./logout-button";

const items = [
  { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Bookings", href: "/admin/dashboard/bookings", icon: CalendarCheck },
  { title: "Manage Media", href: "/admin/dashboard/media", icon: ImageIcon },
  { title: "Contact Messages", href: "/admin/dashboard/messages", icon: MessageSquare },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  const isActive = (href: string) =>
    href === "/admin" ? pathname === href : pathname.startsWith(href);

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border px-6 py-6">
        <h1 className="text-xl font-bold tracking-wide">MahaKumbh</h1>
        <p className="text-xs tracking-widest text-[#e9bb75]">ADMIN PANEL</p>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {items.map(({ title, href, icon: Icon }) => (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton  isActive={isActive(href)} className="h-15">
                  <Link href={href} onClick={() => setOpenMobile(false)}>
                    <Icon />
                    {title}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <LogoutButton />
      </SidebarFooter>
    </Sidebar>
  );
}