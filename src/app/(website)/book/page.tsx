"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ImagePlus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Package = "basic" | "premium";

const PRICES: Record<Package, number> = { basic: 250, premium: 450 };
const NOTES: Record<Package, string> = {
  basic: "Video on WhatsApp + A4 photo print",
  premium: "Everything in Basic + Instagram post",
};
const RELATIONS = ["Myself", "Father", "Mother", "Sister", "Brother", "Friend", "Other"];
const PURPOSES = ["Birthday", "Anniversary", "New job", "Good health", "Peace and happiness", "Other"];

const selectClass = "h-9 w-full rounded-md border border-[#e8d9c8] bg-white px-3 text-sm";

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
      const res = await fetch("/api/booking", { method: "POST", body: new FormData(e.currentTarget) });
      const data = await res.json().catch(() => null);
      if (!res.ok){ setError(data?.message ?? "Something went wrong. Please try again.");
      return;
    }
      setDone(true);
    } catch {
      setError("Something went wrong. Please check your details and try again.");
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
        <Button  className="rounded-full bg-[#a94f2d] hover:bg-[#873d23]">
          <Link href="/">Back to home</Link>
        </Button>
      </main>
    );

  return (
    <main className="bg-[#faf7f0] px-6 py-16 text-[#29251f]">
      <div className="mx-auto max-w-xl">
        <h1 className="text-center font-serif text-4xl text-[#3d2c20]">Start booking</h1>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8 space-y-5 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-[#f7dfc6] sm:p-8"
        >
          {/* Package */}
          <div className="grid grid-cols-2 gap-3">
            {(["basic", "premium"] as const).map((p) => (
              <motion.label
                key={p}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                className={`relative cursor-pointer rounded-xl border p-4 transition-colors ${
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
                    className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-[#a94f2d] text-white"
                  >
                    <Check size={12} />
                  </motion.span>
                )}
                <p className="font-semibold capitalize">{p}</p>
                <p className="text-2xl font-bold text-[#a94f2d]">₹{PRICES[p]}</p>
                <p className="mt-1 text-xs text-[#786f63]">{NOTES[p]}</p>
              </motion.label>
            ))}
          </div>

          {/* Your details */}
          <Input name="name" placeholder="Your full name" required minLength={2} />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              name="phone"
              type="tel"
              placeholder="WhatsApp number"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              required
            />
            <Input name="email" type="email" placeholder="Email" required />
          </div>

          {/* Snan details */}
          <div className="grid gap-5 sm:grid-cols-2">
            <select
              name="forWhom"
              required
              value={forWhom}
              onChange={(e) => setForWhom(e.target.value)}
              className={selectClass}
            >
              <option value="" disabled>Who is this for?</option>
              {RELATIONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <Input name="personName" placeholder="Name of person (or people) in the photo" required />
          </div>

          {forWhom === "Other" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Input name="relationOther" placeholder="Relation (e.g. colleague, teacher)" required />
            </motion.div>
          )}

          <Input name="city" placeholder="City of the person (optional)" />

          <select name="purpose" required defaultValue="" className={selectClass}>
            <option value="" disabled>Purpose</option>
            {PURPOSES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>

          <Textarea name="message" placeholder="Message or prayer (optional)" maxLength={120} />

          {/* Photo */}
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-[#e8d9c8] p-6 text-center text-sm text-[#786f63] transition hover:border-[#a94f2d] hover:bg-[#faf7f0]">
            {preview ? (
              <>
                <motion.img
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  src={preview}
                  alt="Photo preview"
                  className="max-h-56 rounded-lg object-contain"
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
              <Input name="instaHandle" placeholder="Instagram username to tag (optional)" />
              <div className="grid grid-cols-2 gap-3">
                <Input name="instaDate" type="date" required />
                <select name="instaTime" className={selectClass}>
                  <option>Any time</option>
                  <option>Morning</option>
                  <option>Evening</option>
                </select>
              </div>
            </motion.div>
          )}

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="terms" required className="accent-[#a94f2d]" />
            I agree to the terms and conditions
          </label>

          {/* Total */}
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

          {error && <p className="text-sm text-red-600">{error}</p>}

          <Button
            type="submit"
            disabled={loading}
            className="h-11 w-full rounded-full bg-[#a94f2d] transition active:scale-95 hover:bg-[#873d23]"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={16} /> Submitting...
              </>
            ) : (
              "Submit booking"
            )}
          </Button>
        </motion.form>
      </div>
    </main>
  );
}