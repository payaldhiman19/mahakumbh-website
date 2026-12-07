// src/app/admin/dashboard/app-sidebar.tsx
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
    href === "/admin/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border px-6 py-6 group-data-[collapsible=icon]:hidden">
        <h1 className="text-xl font-bold tracking-wide">MahaKumbh</h1>
      </SidebarHeader>

      <SidebarContent>
       <SidebarGroup>
  <SidebarMenu className="gap-3">
    {items.map(({ title, href, icon: Icon }) => (
      <SidebarMenuItem key={href}>
      <SidebarMenuButton
  isActive={isActive(href)}
  tooltip={title}
  className="h-11 group-data-[collapsible=icon]:!size-11 group-data-[collapsible=icon]:!p-0"
>
  <Link
    href={href}
    onClick={() => setOpenMobile(false)}
    className="flex w-full items-center gap-3 px-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
  >
    <Icon className="size-5 shrink-0" />
    <span className="group-data-[collapsible=icon]:hidden">{title}</span>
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