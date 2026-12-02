
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Experience = {
  title: string;
  description: string;
  image: string;
  category: string;
  href: string;
};

const experiences: Experience[] = [
  {
    title: "Amrit Snan",
    description:
      "A sacred ritual bath at the holy confluence, symbolising spiritual purification.",
    image: "/images/events/amritsanan.jpg",
    category: "Sacred Ritual",
    href: "/events",
  },
  {
    title: "Ganga Aarti",
    description:
      "A devotional ceremony of light, prayers and gratitude beside the sacred river.",
    image: "/images/events/gangaarti.jpg",
    category: "Spiritual Tradition",
    href: "/events",
  },
  {
    title: "Kalpvas",
    description:
      "A period of spiritual discipline, meditation and devotion on the riverbanks.",
    image: "/images/events/kalpvas.jpg",
    category: "Ancient Tradition",
    href: "/events",
  },
];

// Parent animation
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

// Individual element animation
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

// Card animation
const imageVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

export default function EventsSection() {
  return (
    <section className="bg-[#f1eadd] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p
              variants={itemVariants}
              className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#a94f2d]"
            >
              Discover Mahakumbh
            </motion.p>

            <motion.h2
              variants={itemVariants}
              className="font-serif text-4xl leading-tight text-[#29251f] md:text-5xl"
            >
              Sacred Experiences
              <br />
              & Places to Explore
            </motion.h2>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link
              href="/explore"
              className="inline-flex items-center gap-3 border-b border-[#a94f2d] pb-2 text-sm font-semibold text-[#a94f2d] transition-all duration-300 hover:gap-5"
            >
              Explore More
              <span>→</span>
            </Link>
          </motion.div>
        </div>

        {/* Experience Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
        >
          {experiences.map((item) => (
            <motion.article
              key={item.title}
              variants={imageVariants}
              className="group"
            >
              <Link href={item.href} className="block">

                {/* Image */}
                <div className="relative h-[300px] overflow-hidden md:h-[330px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Details */}
                <div className="pt-5">

                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a94f2d]">
                    {item.category}
                  </p>

                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif text-2xl text-[#29251f]">
                      {item.title}
                    </h3>

                    <span className="text-lg text-[#a94f2d] transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-[#786f63]">
                    {item.description}
                  </p>

                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
