"use client";

import { useEffect, useState } from "react";
import {  Eye,RefreshCw, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Status = "pending" | "confirmed" | "done" | "cancelled";
type Package = "basic" | "premium";

interface Booking {
  _id: string;
  package: Package;
  price: number;
  name: string;
  phone: string;
  email: string;
  forWhom: string;
  relationOther?: string;
  personName: string;
  city?: string;
  purpose: string;
  message?: string;
  photoUrl: string;
  instaHandle?: string;
  instaDate?: string;
  instaTime?: string;
  status: Status;
  createdAt: string;
}

const STATUSES: Status[] = ["pending", "confirmed", "done", "cancelled"];

const STATUS_STYLES: Record<Status, string> = {
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  confirmed: "border-blue-200 bg-blue-50 text-blue-700",
  done: "border-emerald-200 bg-emerald-50 text-emerald-700",
  cancelled: "border-red-200 bg-red-50 text-red-700",
};

const PACKAGE_STYLES: Record<Package, string> = {
  basic: "border-[#f2c99e] bg-[#fff0df] text-[#b45321]",
  premium: "border-[#c9dcff] bg-[#e7f0ff] text-[#2563eb]",
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

const relation = (b: Booking) => (b.forWhom === "Other" ? b.relationOther : b.forWhom) ?? "";

// Cloudinary URL tricks: small square thumbnail, and a force-download link for printing
const download = (url: string) => url.replace("/upload/", "/upload/fl_attachment/");

const details = (b: Booking): [string, string | undefined][] => [
  ["Package", `${cap(b.package)} · ₹${b.price}`],
  ["Customer", b.name],
  ["Phone", b.phone],
  ["Email", b.email],
  ["Booked for", `${b.personName} (${relation(b)})`],
  ["City", b.city],
  ["Purpose", b.purpose],
  ["Instagram username", b.instaHandle],
  ["Instagram post", b.instaDate && `${b.instaDate}, ${b.instaTime}`],
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Status | "all">("all");
  const [selected, setSelected] = useState<Booking | null>(null);

  // const fetchBookings = async () => {
  //   try {
  //     setLoading(true);
  //     setError("");

  //     const response = await fetch("/api/booking");
  //     const result = await response.json();

  //     if (!response.ok || !result.success) {
  //       throw new Error(result.message || "Failed to fetch bookings");
  //     }

  //     setBookings(result.data);
  //   } catch (err) {
  //     setError(err instanceof Error ? err.message : "Something went wrong");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchBookings();
  // }, []);



  const fetchBookings = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await fetch("/api/booking");
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Failed to fetch bookings");
    }

    setBookings(result.data);
  } catch (err) {
    setError(err instanceof Error ? err.message : "Something went wrong");
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  let cancelled = false;

  const loadBookings = async () => {
    try {
      const response = await fetch("/api/booking");
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch bookings");
      }

      if (!cancelled) {
        setBookings(result.data);
        setError("");
      }
    } catch (err) {
      if (!cancelled) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      }
    } finally {
      if (!cancelled) {
        setLoading(false);
      }
    }
  };

  loadBookings();

  return () => {
    cancelled = true;
  };
}, []);


  // Update the UI straight away, and undo it if the server says no
  async function updateStatus(id: string, status: Status) {
    const previous = bookings;
    setBookings((list) => list.map((b) => (b._id === id ? { ...b, status } : b)));

    const res = await fetch(`/api/booking/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) setBookings(previous);
  }

  const query = search.toLowerCase();
  const filtered = bookings.filter(
    (b) =>
      (filter === "all" || b.status === filter) &&
      `${b.name} ${b.phone} ${b.email} ${b.personName}`.toLowerCase().includes(query)
  );

  const count = (s: Status) => bookings.filter((b) => b.status === s).length;

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Bookings</h1>
          <p className="mt-1 text-sm text-[#786f63]">Manage and track all snan bookings.</p>
        </div>

        <div className="flex gap-3">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#786f63]"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bookings..."
              className="w-64 pl-9"
            />
          </div>
          <Button variant="outline" onClick={fetchBookings} disabled={loading}>
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Status filters */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(["all", ...STATUSES] as const).map((s) => (
          <Button
            key={s}
            size="sm"
            variant={filter === s ? "default" : "outline"}
            onClick={() => setFilter(s)}
            className={`capitalize ${
              filter === s ? "bg-[#a94f2d] text-white hover:bg-[#873d23]" : ""
            }`}
          >
            {s} ({s === "all" ? bookings.length : count(s)})
          </Button>
        ))}
      </div>

     
      {/* Table */}
      <Card className="mt-4 gap-0 overflow-hidden py-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#f6e8d8]/40">
              <TableHead>Customer</TableHead>
              <TableHead className="hidden md:table-cell">Booked for</TableHead>
              <TableHead>Package</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden text-right md:table-cell">Date</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {/* Loading */}
            {loading &&
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  {Array.from({ length: 7 }).map((_, j) => (
                    <TableCell key={j}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}

            {/* Error */}
            {!loading && error && (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center">
                  <p className="text-sm text-red-600">{error}</p>
                  <Button variant="link" onClick={fetchBookings}>
                    Try again
                  </Button>
                </TableCell>
              </TableRow>
            )}

            {/* Empty state */}
            {!loading && !error && filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-10 text-center text-sm text-[#786f63]"
                >
                  {bookings.length === 0
                    ? "No bookings yet"
                    : "No bookings match your filters"}
                </TableCell>
              </TableRow>
            )}

            {/* Booking rows */}
            {!loading &&
              !error &&
              filtered.map((b) => (
                <TableRow key={b._id}>
            

                  <TableCell>
                    <p className="font-medium">{b.name}</p>
                    <p className="text-xs text-[#786f63]">{b.phone}</p>
                  </TableCell>

                  <TableCell className="hidden md:table-cell">
                    <p>{b.personName}</p>
                    <p className="text-xs text-[#786f63]">
                      {relation(b)}
                      {b.city ? ` · ${b.city}` : ""}
                    </p>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant="outline"
                      className={PACKAGE_STYLES[b.package]}
                    >
                      {cap(b.package)} · ₹{b.price}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <select
                      value={b.status}
                      onChange={(e) =>
                        updateStatus(b._id, e.target.value as Status)
                      }
                      className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${STATUS_STYLES[b.status]}`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </TableCell>

                  <TableCell className="hidden text-right text-[#786f63] md:table-cell">
                    {formatDate(b.createdAt)}
                  </TableCell>

                  {/* Preview button */}
                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setSelected(b)}
                      title="view booking details"
                    >
                     <Eye size={18}/>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Card>

      {/* Booking details dialog */}
      <Dialog
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.personName}</DialogTitle>
                <DialogDescription>
                  Booked on {formatDate(selected.createdAt)}
                </DialogDescription>
              </DialogHeader>

              <Badge
                variant="outline"
                className={`w-fit capitalize ${STATUS_STYLES[selected.status]}`}
              >
                {selected.status}
              </Badge>

             <Image
  src={selected.photoUrl}
  alt={selected.personName}
  width={800}
  height={600}
  unoptimized
  className="max-h-80 w-full rounded-lg bg-[#faf7f0] object-contain"
/>

              <dl className="grid grid-cols-2 gap-4 text-sm">
                {details(selected)
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs text-[#786f63]">{label}</dt>
                      <dd className="mt-0.5 font-medium">{value}</dd>
                    </div>
                  ))}
              </dl>

              {selected.message && (
                <div className="text-sm">
                  <p className="text-xs text-[#786f63]">
                    Message or prayer
                  </p>
                  <p className="mt-0.5 whitespace-pre-wrap leading-6">
                    {selected.message}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <a
                  href={download(selected.photoUrl)}
                  className={buttonVariants({ variant: "outline" })}
                >
                  Download photo
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

    </div>
  );
}



