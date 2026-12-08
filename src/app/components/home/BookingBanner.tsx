
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BookingBanner() {
  return (
<section className="w-full bg-[#a94f2d] px-6 py-16 sm:px-12 sm:py-20 lg:px-20">    
    
     <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">

        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#a94f2d]">
            Your Journey Begins Here
          </p>

          <h2 className="font-sans text-3xl font-bold leading-tight tracking-tight text-[#fffaf0] sm:text-4xl lg:text-5xl">
            Be Part of the
            <span className="block text-[#fffaf0]">
              Sacred Gathering
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#f3cf91] sm:text-base">
            Experience the spirit of Nashik–Trimbakeshwar
            Simhastha 2027. Plan your visit and be part
            of this extraordinary gathering of faith.
          </p>
        </div>

        <div className="shrink-0">
          <Link
            href="/book"
className="group inline-flex items-center gap-3 rounded-full bg-[#f3cf91] px-8 py-4 text-sm font-bold text-[#493326] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#ffe0a3]"          >
            Start Booking
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}
