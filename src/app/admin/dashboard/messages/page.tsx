
"use client";

import { useEffect, useState } from "react";
import { Mail, MessageSquare, RefreshCw } from "lucide-react";

interface Contact {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export default function MessagesPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">
            Contact Messages
          </h1>
          <p className="mt-2 text-sm text-[#786f63]">
            Messages received from website visitors.
          </p>
        </div>

        <button
          onClick={fetchContacts}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border border-[#e9dfd0] bg-white px-4 py-2 text-sm font-medium hover:bg-[#f1eadd] disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Total messages */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[#e9dfd0] bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-[#f1eadd] p-3 text-[#a94f2d]">
              <Mail size={21} />
            </div>

            <div>
              <p className="text-sm text-[#786f63]">
                Total Messages
              </p>
              <h2 className="text-2xl font-semibold">
                {contacts.length}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">
          Recent Messages
        </h2>

        {loading ? (
          <div className="rounded-xl border border-[#e9dfd0] bg-white p-10 text-center">
            <p className="text-sm text-[#786f63]">
              Loading messages...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-white p-6 text-center">
            <p className="text-sm text-red-600">{error}</p>
            <button
              onClick={fetchContacts}
              className="mt-3 text-sm font-medium text-[#a94f2d]"
            >
              Try again
            </button>
          </div>
        ) : contacts.length === 0 ? (
          <div className="rounded-xl border border-[#e9dfd0] bg-white p-10 text-center">
            <MessageSquare
              size={32}
              className="mx-auto mb-3 text-[#a94f2d]"
            />
            <h3 className="font-semibold">No messages yet</h3>
            <p className="mt-2 text-sm text-[#786f63]">
              Contact form submissions will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {contacts.map((contact) => (
              <div
                key={contact._id}
                className="rounded-xl border border-[#e9dfd0] bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-[#29251f]">
                      {contact.name}
                    </h3>

                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 text-sm text-[#a94f2d] hover:underline"
                    >
                      {contact.email}
                    </a>
                  </div>

                  <span className="text-xs text-[#786f63]">
                    {new Date(contact.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="mt-4 border-t border-[#eee5d9] pt-4">
                  <p className="text-sm font-semibold">
                    {contact.subject}
                  </p>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#786f63]">
                    {contact.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
