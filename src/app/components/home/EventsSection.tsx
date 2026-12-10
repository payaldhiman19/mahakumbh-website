
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Experience = {
  title: string;
  description: string;
  slot: string;
  category: string;
  href: string;
};

type ImageItem = {
  page: string;
  slot: string;
  imageUrl: string;
};

const experiences: Experience[] = [
  {
    title: "Amrit Snan",
    description:
      "A sacred ritual bath at the holy confluence, symbolising spiritual purification.",
    slot: "amrit-snan", // was "events/amritsanan.jpg"
    category: "Sacred Ritual",
    href: "/events",
  },
  {
    title: "Ganga Aarti",
    description:
      "A devotional ceremony of light, prayers and gratitude beside the sacred river.",
    slot: "ganga-aarti", // was "events/gangaarti.jpg"
    category: "Spiritual Tradition",
    href: "/events",
  },
  {
    title: "Kalpvas",
    description:
      "A period of spiritual discipline, meditation and devotion on the riverbanks.",
    slot: "kalpvas", // was "events/kalpvas.jpg"
    category: "Ancient Tradition",
    href: "/events",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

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
  const [images, setImages] = useState<ImageItem[]>([]);

  useEffect(() => {
  const controller = new AbortController();

  const fetchImages = async () => {
    try {
      const response = await fetch("/api/admin/images?page=home", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch images");
      }

      const result = await response.json();

      if (Array.isArray(result.data)) {
        setImages(result.data);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      console.error("Error fetching EventsSection images:", error);
    }
  };

  fetchImages();

  return () => controller.abort();
}, []);

const getImage = (slot: string) =>
  images.find((i) => i.page === "home" && i.slot === slot)?.imageUrl;
  return (
    <section className="bg-[#f1eadd] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p
              variants={itemVariants}
              className="mb-3 text-sm font-bold uppercase tracking-[0.15em] text-[#a94f2d]"
            >
              Discover Mahakumbh
            </motion.p>
           <motion.h2
            variants={itemVariants}
            className="font-sans text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#29251f] md:text-5xl lg:text-6xl"
          >
            Sacred Experiences
            <span className="mt-1 block text-[#a94f2d]">
              & Places to Explore
            </span>
          </motion.h2>
           <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-gray-700 text-base leading-8 text-[#786f63] md:text-lg"
          >
            Explore the sacred rituals, timeless traditions and
            spiritual experiences that make Mahakumbh an
            extraordinary celebration of faith and devotion.
          </motion.p>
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
          {experiences.map((item) => {
            const imageUrl = getImage(item.slot);

            return (
              <motion.article
                key={item.title}
                variants={imageVariants}
                className="group"
              >
                <Link href={item.href} className="block">
                  <div className="relative h-[300px] overflow-hidden md:h-[330px]">
                    {imageUrl && (
                      <Image
                        src={imageUrl}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>

                  {/* Details */}
                  <div className="pt-5">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a94f2d]">
                      {item.category}
                    </p>

                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-2xl font-bold text-[#29251f]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm text-gray-700 leading-7 text-[#786f63]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
