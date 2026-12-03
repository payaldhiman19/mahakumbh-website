
import Link from "next/link";
import {
  LayoutDashboard,
  Image,
  MessageSquare,
  Settings,
  Menu,
  Bell,
} from "lucide-react";

// import Logout from "./logout";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#29251f] md:flex">
      {/* Sidebar */}
      <aside className="w-full border-b border-[#e9dfd0] bg-[#493326] text-white md:fixed md:inset-y-0 md:left-0 md:flex md:w-64 md:flex-col md:border-b-0">
        <div className="border-b border-white/10 px-6 py-6">
          <h1 className="text-xl font-bold tracking-wide">
            MahaKumbh
          </h1>
          <p className="mt-1 text-xs tracking-widest text-[#e9bb75]">
            ADMIN PANEL
          </p>
        </div>

        <nav className="flex gap-2 overflow-x-auto p-4 md:flex-1 md:flex-col">
          <Link
            href="/admin/dashboard"
            className="flex shrink-0 items-center gap-3 rounded-lg bg-[#a94f2d] px-4 py-3 text-sm font-medium"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link
            href="/admin/dashboard"
            className="flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <Image size={18} />
            Manage Images
          </Link>

          <Link
            href="/admin/dashboard/messages"
            className="flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <MessageSquare size={18} />
            Contact Messages
          </Link>

          <Link
            href="/admin/dashboard"
            className="flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <Settings size={18} />
            Settings
          </Link>
        </nav>

        <div className="border-t border-white/10 p-4">
          {/* <Logout /> */}
        </div>
      </aside>

      {/* Main area */}
      <div className="min-w-0 flex-1 md:ml-64">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#e9dfd0] bg-[#faf7f0]/95 px-5 backdrop-blur md:px-8">
          <div>
            <p className="text-sm font-semibold">Admin Dashboard</p>
            <p className="text-xs text-[#786f63]">
              Manage your MahaKumbh website
            </p>
          </div>

          <button
            type="button"
            aria-label="Notifications"
            className="rounded-full border border-[#e9dfd0] p-2 text-[#493326] transition hover:bg-[#f1eadd]"
          >
            <Bell size={18} />
          </button>
        </header>

        <main className="p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
