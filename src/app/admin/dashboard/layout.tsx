// src/app/admin/(dashboard)/layout.tsx
import { redirect } from "next/navigation";
import { Bell } from "lucide-react";
import { getAdmin } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "./app-sidebar";
export const instant = false;
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!(await getAdmin())) redirect("/admin/login");

  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="bg-[#faf7f0] text-[#29251f]">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-[#e9dfd0] bg-[#faf7f0]/95 px-4 backdrop-blur md:px-8">
          <SidebarTrigger />
          <div className="flex-1">
            <p className="text-sm font-semibold">Admin Dashboard</p>
            <p className="text-xs text-[#786f63]">Manage your MahaKumbh website</p>
          </div>
          <Button variant="outline" size="icon" aria-label="Notifications" className="rounded-full">
            <Bell size={18} />
          </Button>
        </header>

        <div className="p-5 md:p-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}