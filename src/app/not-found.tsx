import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-[#faf7f0] px-6 py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-12 h-72 w-72 rounded-full bg-[#d69a42]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-[#a94f2d]/10 blur-3xl"
      />

      <section className="relative mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-[#d9cbb8] bg-white/70 text-[#a94f2d] shadow-sm">
          <Compass aria-hidden="true" size={30} strokeWidth={1.5} />
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#a94f2d]">
          A little detour
        </p>
        <p
          aria-hidden="true"
          className="font-serif text-8xl font-medium leading-none tracking-tight text-[#d9cbb8] sm:text-9xl"
        >
          404
        </p>
        <h1 className="mt-5 text-3xl font-medium leading-tight text-[#29251f] sm:text-4xl">
          This page is off the path.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-[#786f63] sm:text-lg">
          The page you&apos;re looking for may have moved or no longer exists.
          Let&apos;s guide you back to the Mahakumbh journey.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#a94f2d] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#853b22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a94f2d]"
          >
            Return home
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <Link
            href="/events"
            className="inline-flex items-center rounded-full border border-[#d9cbb8] px-6 py-3 text-sm font-semibold text-[#51483e] transition-colors hover:border-[#a94f2d] hover:text-[#a94f2d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a94f2d]"
          >
            Explore events
          </Link>
        </div>
      </section>
    </main>
  );
}