
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";

export default async function DashboardPage() {
  const admin = await getAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <div>
      <p className="text-sm font-medium text-[#a94f2d]">
        ADMIN PANEL
      </p>

      <h1 className="mt-2 text-3xl font-bold text-[#493326]">
        Welcome to Dashboard
      </h1>

      <p className="mt-2 text-[#786f63]">
        Manage your MahaKumbh website from here.
      </p>
    </div>
  );
}
