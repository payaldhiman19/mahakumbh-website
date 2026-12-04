"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <Button
      variant="ghost"
      onClick={logout}
      className="w-full justify-start gap-3 text-white/75 hover:bg-white/10 hover:text-white"
    >
      <LogOut size={18} /> Logout
    </Button>
  );
}