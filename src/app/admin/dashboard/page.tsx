import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import {
  CalendarCheck,
  Images,
  MessageSquare,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
} from "lucide-react";

import { getAdmin } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Booking } from "@/models/booking";
import ImageModel from "@/models/image";
import Contact from "@/models/Contact";
function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const statusStyles: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  done: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

// Extra look-and-feel only (colors for the small status dots and cards)
const statusDots: Record<string, string> = {
  pending: "bg-yellow-500",
  confirmed: "bg-blue-500",
  done: "bg-green-500",
  cancelled: "bg-red-500",
};

const statusAccents: Record<string, string> = {
  Pending: "border-l-yellow-400 bg-yellow-50 text-yellow-600",
  Confirmed: "border-l-blue-400 bg-blue-50 text-blue-600",
  Completed: "border-l-green-500 bg-green-50 text-green-600",
  Cancelled: "border-l-red-400 bg-red-50 text-red-600",
};

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-[#786f63]">
          Loading dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  const admin = await getAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  await connectDB();

  // Fetch dashboard statistics and recent records
  const [
    totalBookings,
    totalImages,
    totalMessages,
    pendingBookings,
    confirmedBookings,
    completedBookings,
    cancelledBookings,
    recentBookings,
    recentMessages,
  ] = await Promise.all([
    Booking.countDocuments(),
    ImageModel.countDocuments(),
    Contact.countDocuments(),
    Booking.countDocuments({ status: "pending" }),
    Booking.countDocuments({ status: "confirmed" }),
    Booking.countDocuments({ status: "done" }),
    Booking.countDocuments({ status: "cancelled" }),
    Booking.find().sort({ createdAt: -1 }).limit(5).lean(),
    Contact.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  const stats = [
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: CalendarCheck,
      href: "/admin/dashboard/bookings",
    },
    {
      title: "Total Images",
      value: totalImages,
      icon: Images,
      href: "/admin/dashboard/media",
    },
    {
      title: "Contact Messages",
      value: totalMessages,
      icon: MessageSquare,
      href: "/admin/dashboard/messages",
    },
  ];

  const bookingStatuses = [
    { title: "Pending", value: pendingBookings, icon: Clock },
    { title: "Confirmed", value: confirmedBookings, icon: CheckCircle },
    { title: "Completed", value: completedBookings, icon: CheckCircle },
    { title: "Cancelled", value: cancelledBookings, icon: XCircle },
  ];

  return (
    <div className="space-y-10">

      {/* Heading */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#493326] via-[#7a3b22] to-[#a94f2d] p-8 shadow-lg sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/5" />

        <div className="relative">

          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Dashboard Overview
          </h1>

          <p className="mt-2 max-w-xl text-[#f6e8d8]/80">
            Manage your MahaKumbh website from here.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="group relative overflow-hidden rounded-2xl border border-[#e5dac9] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#a94f2d]/40 hover:shadow-xl"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#a94f2d] to-[#e0a06b]" />

              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#786f63]">
                  {item.title}
                </p>

                <div className="rounded-xl bg-[#f6e8d8] p-3 text-[#a94f2d] transition duration-300 group-hover:scale-110 group-hover:bg-[#a94f2d] group-hover:text-white">
                  <Icon size={22} />
                </div>
              </div>

              <h2 className="mt-5 text-4xl font-extrabold text-[#493326]">
                {item.value}
              </h2>

              <p className="mt-4 flex items-center gap-1 text-sm font-medium text-[#a94f2d]">
                View details
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </p>
            </Link>
          );
        })}
      </div>

      {/* Booking Status */}
      <section>
        <div className="mb-5 flex items-center gap-3">
          <span className="h-6 w-1.5 rounded-full bg-[#a94f2d]" />
          <h2 className="text-xl font-semibold text-[#493326]">
            Booking Status
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {bookingStatuses.map((item) => {
            const Icon = item.icon;
            const accent = statusAccents[item.title];

            return (
              <div
                key={item.title}
                className={`flex items-center gap-4 rounded-xl border border-l-4 border-[#e5dac9] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                  accent.split(" ")[0]
                }`}
              >
                <div
                  className={`rounded-xl p-3 ${accent
                    .split(" ")
                    .slice(1)
                    .join(" ")}`}
                >
                  <Icon size={21} />
                </div>

                <div>
                  <p className="text-sm text-[#786f63]">
                    {item.title}
                  </p>
                  <p className="text-2xl font-bold text-[#493326]">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Bookings */}
      <section className="overflow-hidden rounded-2xl border border-[#e5dac9] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#e5dac9] bg-gradient-to-r from-[#faf7f0] to-white p-5">
          <div className="flex items-center gap-3">
            <span className="h-6 w-1.5 rounded-full bg-[#a94f2d]" />
            <h2 className="text-lg font-semibold text-[#493326]">
              Recent Bookings
            </h2>
          </div>

          <Link
            href="/admin/dashboard/bookings"
            className="group flex items-center gap-2 rounded-full bg-[#f6e8d8] px-4 py-2 text-sm font-medium text-[#a94f2d] transition hover:bg-[#a94f2d] hover:text-white"
          >
            View All{" "}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {recentBookings.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#786f63]">
            No bookings available yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#faf7f0] text-xs uppercase tracking-wide text-[#786f63]">
                <tr>
                  <th className="px-5 py-3 font-semibold">Customer</th>
                  <th className="px-5 py-3 font-semibold">Package</th>
                  <th className="px-5 py-3 font-semibold">Price</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Date</th>
                </tr>
              </thead>

              <tbody>
                {recentBookings.map((booking) => (
                  <tr
                    key={booking._id.toString()}
                    className="border-t border-[#eee5d9] transition hover:bg-[#faf7f0]"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#a94f2d] to-[#e0a06b] text-sm font-semibold uppercase text-white">
                          {booking.name?.charAt(0)}
                        </div>
                        <span className="font-medium text-[#493326]">
                          {booking.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 capitalize text-[#786f63]">
                      {booking.package}
                    </td>

                    <td className="px-5 py-4 font-semibold text-[#493326]">
                      ₹{booking.price}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium capitalize ${
                          statusStyles[booking.status] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            statusDots[booking.status] || "bg-gray-500"
                          }`}
                        />
                        {booking.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-[#786f63]">
                      {formatDate(booking.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Recent Messages */}
      <section className="overflow-hidden rounded-2xl border border-[#e5dac9] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#e5dac9] bg-gradient-to-r from-[#faf7f0] to-white p-5">
          <div className="flex items-center gap-3">
            <span className="h-6 w-1.5 rounded-full bg-[#a94f2d]" />
            <h2 className="text-lg font-semibold text-[#493326]">
              Recent Messages
            </h2>
          </div>

          <Link
            href="/admin/dashboard/messages"
            className="group flex items-center gap-2 rounded-full bg-[#f6e8d8] px-4 py-2 text-sm font-medium text-[#a94f2d] transition hover:bg-[#a94f2d] hover:text-white"
          >
            View All{" "}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#786f63]">
            No contact messages available yet.
          </p>
        ) : (
          <div className="divide-y divide-[#eee5d9]">
            {recentMessages.map((message) => (
              <div
                key={message._id.toString()}
                className="flex gap-4 p-5 transition hover:bg-[#faf7f0]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#493326] to-[#a94f2d] font-semibold uppercase text-white">
                  {message.name?.charAt(0)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div>
                      <h3 className="font-medium text-[#493326]">
                        {message.name}
                      </h3>

                      <p className="mt-1 inline-block rounded-full bg-[#f6e8d8] px-3 py-0.5 text-xs font-medium text-[#a94f2d]">
                        {message.subject}
                      </p>
                    </div>

                    <span className="text-xs text-[#786f63]">
                      {formatDate(message.createdAt)}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#786f63]">
                    {message.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}