
"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Globe2,
  Users,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";
import { motion, type Variants } from "framer-motion";

type Stat = {
  value: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

const stats: Stat[] = [
  {
    value: "66 Cr+",
    label: "Pilgrim Visits",
    description:
      "A remarkable gathering at the sacred Triveni Sangam.",
    icon: Users,
  },
  {
    value: "80+",
    label: "Countries Represented",
    description:
      "Visitors from across the world came together in faith.",
    icon: Globe2,
  },
  {
    value: "45",
    label: "Days of Celebration",
    description:
      "A continuous celebration of devotion and tradition.",
    icon: CalendarDays,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function DevoteesBeyondSection() {
  return (
    <section className="relative overflow-hidden bg-[#f8f5ed] px-6 py-20 md:px-12 md:py-24 lg:px-20">

      {/* Subtle Decorative Elements */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border border-[#a77b58]/10" />

      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-[#a77b58]/10" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <motion.p
            variants={itemVariants}
            className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a65335]"
          >
            A Gathering Beyond Boundaries
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="font-serif text-3xl leading-tight text-[#49382c] md:text-4xl lg:text-5xl"
          >
            One Sacred Gathering.
            <span className="mt-1 block italic text-[#a65335]">
              Millions of Stories.
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#78695b]"
          >
            Mahakumbh 2025 brought people together from across India
            and the world. An extraordinary celebration of faith,
            unity and India's timeless spiritual heritage.
          </motion.p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 md:grid-cols-3"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <motion.article
                key={stat.label}
                variants={itemVariants}
                className="group border border-[#d9cbb8] bg-[#fbf9f4] px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#a65335]/50 hover:shadow-[0_8px_25px_rgba(85,61,42,0.06)] md:px-7"
              >
                {/* Icon */}
                <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#d9cbb8] bg-[#f5eee3] text-[#a65335] transition-colors duration-300 group-hover:bg-[#a65335] group-hover:text-white">
                  <Icon size={19} strokeWidth={1.5} />
                </div>

                {/* Value */}
                <h3 className="font-serif text-4xl text-[#a65335] md:text-5xl">
                  {stat.value}
                </h3>

                {/* Label */}
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#49382c]">
                  {stat.label}
                </p>

                {/* Description */}
                <p className="mx-auto mt-3 max-w-xs text-xs leading-6 text-[#78695b]">
                  {stat.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
