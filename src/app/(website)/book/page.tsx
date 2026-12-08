"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ImagePlus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

type Package = "basic" | "premium";

const PRICES: Record<Package, number> = { basic: 250, premium: 450 };
const NOTES: Record<Package, string> = {
  basic: "Video on WhatsApp + A4 photo print",
  premium: "Everything in Basic + Instagram post",
};
const RELATIONS = ["Myself", "Father", "Mother", "Sister", "Brother", "Friend", "Other"];
const PURPOSES = ["Birthday", "Anniversary", "New job", "Good health", "Peace and happiness", "Other"];

// Mobile: taller fields + 16px text (stops iOS zoom-on-focus). Desktop (sm+): original compact size.
const fieldClass = "h-12 text-base sm:h-9 sm:text-sm";
const selectClass =
  "h-12 w-full rounded-md border border-[#e8d9c8] bg-white px-3 text-base sm:h-9 sm:text-sm";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="pt-1 text-xs font-semibold uppercase tracking-wider text-[#a94f2d] sm:hidden">
      {children}
    </p>
  );
}

export default function BookingPage() {
  const [pkg, setPkg] = useState<Package>("basic");
  const [forWhom, setForWhom] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setError("");
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      e.target.value = "";
      return setError("Please choose a JPG or PNG photo");
    }
    if (file.size > 4 * 1024 * 1024) {
      e.target.value = "";
      return setError("Photo must be under 4 MB");
    }
    setPreview(URL.createObjectURL(file));
  }

 async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const form = e.currentTarget;

    const res = await fetch("/api/booking", {
      method: "POST",
      body: new FormData(form),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      const message = data?.message ?? "Something went wrong. Please try again.";
      setError(message);
      toast.error(message);
      return;
    }

    toast.success("Booking submitted successfully!");

    form.reset();
    setPkg("basic");
    setForWhom("");

    if (preview) {
      URL.revokeObjectURL(preview);
      setPreview(null);
    }

    setDone(true);

    setTimeout(() => {
      setDone(false);
    }, 5000);

  } catch {
    const message = "Something went wrong. Please check your details and try again.";
    setError(message);
    toast.error(message);
  } finally {
    setLoading(false);
  }
}
  if (done)
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-[#faf7f0] px-6 text-center">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"
        >
          <Check size={32} />
        </motion.span>
        <h1 className="font-serif text-3xl text-[#3d2c20]">Booking received</h1>
        <p className="text-[#786f63]">We will contact you on WhatsApp to confirm.</p>
        <Button className="h-12 rounded-full bg-[#a94f2d] px-8 hover:bg-[#873d23] sm:h-9">
          <Link href="/">Back to home</Link>
        </Button>
      </main>
    );

  const submitLabel = loading ? (
    <>
      <Loader2 className="animate-spin" size={16} /> Submitting...
    </>
  ) : (
    "Submit booking"
  );

  return (
    <main className="min-h-screen bg-[#faf7f0] px-4 pb-32 text-[#29251f] sm:px-6 sm:py-14 sm:pb-16">
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(560px,1.1fr)] lg:gap-14">
        <section className="px-1 pt-0 sm:px-0 sm:pt-0 lg:sticky lg:top-20">
          <h1 className="max-w-xl font-sans text-2xl font-bold leading-[1.0] tracking-tight text-[#29251f] sm:text-3xl xl:text-5xl">
            A sacred experience,
            <span className="mt-1 block text-[#a94f2d]">wherever you are.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-5 text-[#786f63] sm:text-sm">
            We offer a thoughtful way to share your details, submit a photograph and take part in this special spiritual occasion from wherever you are.
          </p>
          <div className="mt-3 overflow-hidden rounded-2xl border border-[#eadcc9] bg-[#fffaf3]">
            <div className="grid grid-cols-3 divide-x divide-[#e1cfb8] px-2 py-4 text-center">
              <div className="px-1">
                <p className="text-lg font-bold text-[#a94f2d]">01</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#786f63]">Choose</p>
              </div>
              <div className="px-1">
                <p className="text-lg font-bold text-[#a94f2d]">02</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#786f63]">Personalise</p>
              </div>
              <div className="px-1">
                <p className="text-lg font-bold text-[#a94f2d]">03</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#786f63]">Submit</p>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <h2 className="font-sans text-xl font-bold text-[#3d2c20]">How it works</h2>
            <div className="mt-5 space-y-5">
              <div className="flex gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#a94f2d] text-sm font-bold text-white">1</span>
                <div>
                  <h3 className="font-semibold text-[#3d2c20]">Choose your experience</h3>
                  <p className="mt-1 text-sm leading-5 text-[#786f63]">Compare the Basic and Premium options and select the one that suits you.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#a94f2d] text-sm font-bold text-white">2</span>
                <div>
                  <h3 className="font-semibold text-[#3d2c20]">Share your details</h3>
                  <p className="mt-1 text-sm leading-5 text-[#786f63]">Enter the requested information and upload your JPG or PNG photograph.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#a94f2d] text-sm font-bold text-white">3</span>
                <div>
                  <h3 className="font-semibold text-[#3d2c20]">Submit your booking</h3>
                  <p className="mt-1 text-sm leading-5 text-[#786f63]">Send your request. The page will show a confirmation when your booking is received.</p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 border-l-2 border-[#d6a64f] pl-4 text-sm italic leading-6 text-[#786f63]">
            Created for devotees who want to feel connected to the sacred occasion, even when they cannot be there in person.
          </p>
        </section>

        {/* Original booking form — its fields, state, pricing and submission remain unchanged */}
        <div className="mx-auto w-full max-w-xl lg:max-w-none">
          <h2 className="border-b border-[#e8ddce] px-1 pb-5 text-left font-sans text-2xl font-bold tracking-tight text-[#3d2c20] sm:px-0 sm:text-3xl">
  Start Your Booking
  <span className="mt-2 block text-sm font-normal leading-6 text-[#786f63]">
    Fill in your details below to begin your sacred experience.
  </span>
</h2>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          // Mobile: full-width white sheet. Desktop: floating card.
          className="space-y-5 rounded-t-3xl bg-white px-5 py-6 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] sm:mt-8 sm:rounded-2xl sm:p-8 sm:shadow-lg sm:ring-1 sm:ring-[#f7dfc6]"
        >
          {/* Package: stacked rows on mobile, 2 columns on desktop */}
          <SectionTitle>Choose package</SectionTitle>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(["basic", "premium"] as const).map((p) => (
              <motion.label
                key={p}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 transition-colors sm:block ${
                  pkg === p ? "border-[#a94f2d] bg-[#fff0df]" : "border-[#e8d9c8] hover:bg-[#faf7f0]"
                }`}
              >
                <input
                  type="radio"
                  name="package"
                  value={p}
                  checked={pkg === p}
                  onChange={() => setPkg(p)}
                  className="sr-only"
                />
                {pkg === p && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-[#a94f2d] text-white sm:right-3 sm:top-3"
                  >
                    <Check size={12} />
                  </motion.span>
                )}
                <div className="min-w-0 pr-6 sm:pr-0">
                  <p className="font-semibold capitalize">{p}</p>
                  <p className="mt-0.5 text-xs text-[#786f63] sm:mt-1">{NOTES[p]}</p>
                </div>
                <p className="shrink-0 pr-6 text-2xl font-bold text-[#a94f2d] sm:order-first sm:pr-0">
                  ₹{PRICES[p]}
                </p>
              </motion.label>
            ))}
          </div>

          {/* Your details */}
          <SectionTitle>Your details</SectionTitle>
          <Input
            name="name"
            placeholder="Your full name"
            required
            minLength={2}
            autoComplete="name"
            className={fieldClass}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="WhatsApp number"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              required
              className={fieldClass}
            />
            <Input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email"
              required
              className={fieldClass}
            />
          </div>

          {/* Snan details */}
          <SectionTitle>Who is it for?</SectionTitle>
          <div className="grid gap-5 sm:grid-cols-2">
            <select
              name="forWhom"
              required
              value={forWhom}
              onChange={(e) => setForWhom(e.target.value)}
              className={selectClass}
            >
              <option value="" disabled>
                Who is this for?
              </option>
              {RELATIONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <Input
              name="personName"
              placeholder="Name of person (or people) in the photo"
              required
              className={fieldClass}
            />
          </div>

          {forWhom === "Other" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Input
                name="relationOther"
                placeholder="Relation (e.g. colleague, teacher)"
                required
                className={fieldClass}
              />
            </motion.div>
          )}

          <Input name="city" placeholder="City of the person (optional)" className={fieldClass} />

          <select name="purpose" required defaultValue="" className={selectClass}>
            <option value="" disabled>
              Purpose
            </option>
            {PURPOSES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>

          <Textarea
            name="message"
            placeholder="Message or prayer (optional)"
            maxLength={120}
            className="min-h-24 text-base sm:min-h-16 sm:text-sm"
          />

          {/* Photo */}
          <SectionTitle>Photo</SectionTitle>
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-[#e8d9c8] p-5 text-center text-sm text-[#786f63] transition hover:border-[#a94f2d] hover:bg-[#faf7f0] sm:p-6">
            {preview ? (
              <>
                <motion.img
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  src={preview}
                  alt="Photo preview"
                  className="max-h-48 rounded-lg object-contain sm:max-h-56"
                />
                <span>Tap to change photo</span>
              </>
            ) : (
              <>
                <ImagePlus size={32} className="text-[#a94f2d]" />
                <span>Tap to choose a photo (JPG or PNG, up to 4 MB)</span>
              </>
            )}
            <input
              name="photo"
              type="file"
              accept="image/jpeg,image/png"
              required
              onChange={onPhoto}
              className="sr-only"
            />
          </label>

          {/* Instagram (Premium only) */}
          {pkg === "premium" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <p className="text-sm text-[#786f63]">Instagram post details</p>
              <Input
                name="instaHandle"
                placeholder="Instagram username to tag (optional)"
                className={fieldClass}
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Input name="instaDate" type="date" required className={fieldClass} />
                <select name="instaTime" className={selectClass}>
                  <option>Any time</option>
                  <option>Morning</option>
                  <option>Evening</option>
                </select>
              </div>
            </motion.div>
          )}

          <label className="flex items-start gap-3 py-1 text-sm sm:items-center sm:gap-2 sm:py-0">
            <input
              type="checkbox"
              name="terms"
              required
              className="mt-0.5 size-5 accent-[#a94f2d] sm:mt-0 sm:size-4"
            />
            I agree to the terms and conditions
          </label>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 sm:bg-transparent sm:p-0">
              {error}
            </p>
          )}

          {/* Desktop: total + button inside the card */}
          <div className="hidden space-y-5 sm:block">
            <div className="flex items-center justify-between border-t border-[#f2e6d6] pt-5">
              <span className="text-[#786f63]">Total</span>
              <motion.span
                key={pkg}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-3xl font-bold text-[#a94f2d]"
              >
                ₹{PRICES[pkg]}
              </motion.span>
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full rounded-full bg-[#a94f2d] transition active:scale-95 hover:bg-[#873d23]"
            >
              {submitLabel}
            </Button>
          </div>

          {/* Mobile: sticky bottom bar with total + submit, always reachable */}
          <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-4 border-t border-[#f2e6d6] bg-white/95 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:hidden">
            <div className="leading-tight">
              <p className="text-xs text-[#786f63]">Total</p>
              <motion.p
                key={pkg}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-2xl font-bold text-[#a94f2d]"
              >
                ₹{PRICES[pkg]}
              </motion.p>
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="h-12 flex-1 rounded-full bg-[#a94f2d] text-base transition active:scale-95 hover:bg-[#873d23]"
            >
              {submitLabel}
            </Button>
          </div>
        </motion.form>
        </div>
      </div>
    </main>
  );
}