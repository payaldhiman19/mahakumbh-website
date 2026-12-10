"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { RefreshCw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

interface Contact {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function MessagesPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Contact | null>(null);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/contact");
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch messages");
      }

      setContacts(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
useEffect(() => {
  let cancelled = false;

  const loadContacts = async () => {
    try {
      const response = await fetch("/api/contact");
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch messages");
      }

      if (!cancelled) {
        setContacts(result.data);
        setError("");
      }
    } catch (err) {
      if (!cancelled) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      }
    } finally {
      if (!cancelled) {
        setLoading(false);
      }
    }
  };

  loadContacts();

  return () => {
    cancelled = true;
  };
}, []);

  const query = search.toLowerCase();
  const filtered = contacts.filter((c) =>
    `${c.name} ${c.email} ${c.subject}`.toLowerCase().includes(query)
  );

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Contact Messages</h1>
          <p className="mt-1 text-sm text-[#786f63]">
            {contacts.length} messages from website visitors
          </p>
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
              placeholder="Search messages..."
              className="w-64 pl-9"
            />
          </div>
          <Button variant="outline" onClick={fetchContacts} disabled={loading}>
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Table */}
      <Card className="mt-6 gap-0 overflow-hidden py-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#f6e8d8]/40">
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead className="hidden md:table-cell">Message</TableHead>
              <TableHead className="text-right">Date</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading &&
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  {Array.from({ length: 5 }).map((_, j) => (
                    <TableCell key={j}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}

            {!loading && error && (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center">
                  <p className="text-sm text-red-600">{error}</p>
                  <Button variant="link" onClick={fetchContacts}>
                    Try again
                  </Button>
                </TableCell>
              </TableRow>
            )}

            {!loading && !error && filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center text-sm text-[#786f63]">
                  {contacts.length === 0 ? "No messages yet" : "No messages match your search"}
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              !error &&
              filtered.map((c) => (
                <TableRow key={c._id} onClick={() => setSelected(c)} className="cursor-pointer">
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell>{c.email}</TableCell>
                  <TableCell>{c.subject}</TableCell>
                  <TableCell className="hidden max-w-xs truncate text-[#786f63] md:table-cell">
                    {c.message}
                  </TableCell>
                  <TableCell className="text-right text-[#786f63]">
                    {formatDate(c.createdAt)}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Card>

      {/* Full message */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.subject}</DialogTitle>
                <DialogDescription>
                  {selected.name} · {selected.email} · {formatDate(selected.createdAt)}
                </DialogDescription>
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}