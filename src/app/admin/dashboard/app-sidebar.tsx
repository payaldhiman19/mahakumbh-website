// src/app/admin/dashboard/app-sidebar.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
  
  const [logo, setLogo] = useState<string | null>(null);

useEffect(() => {
  const controller = new AbortController();

  const fetchLogo = async () => {
    try {
      const response = await fetch("/api/admin/images?page=gallery", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch logo");
      }

      const result = await response.json();

      if (Array.isArray(result.data)) {
        const logoItem = result.data.find(
          (item: { title: string }) => item.title === "Logo"
        );

        setLogo(logoItem?.imageUrl || null);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      console.error("Failed to fetch logo:", error);
    }
  };

  fetchLogo();

  return () => controller.abort();
}, []);


  const isActive = (href: string) =>
    href === "/admin/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
  <Sidebar collapsible="icon">
  <SidebarHeader className="border-b border-sidebar-border px-2 py-5">
  <Link href="/admin/dashboard" className="flex items-center justify-center">
    {logo && (
      <>
        {/* Full logo when expanded */}
        <Image
          src={logo}
          alt="Mahakumbh"
          width={150}
          height={55}
          className="h-12 w-auto object-contain group-data-[collapsible=icon]:hidden"
        />
        <div className="hidden h-10 w-10 overflow-hidden group-data-[collapsible=icon]:block">
          <Image
            src={logo}
            alt="Mahakumbh icon"
            width={150}
            height={55}
            className="h-full w-full object-cover object-left"
          />
        </div>
      </>
    )}
  </Link>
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