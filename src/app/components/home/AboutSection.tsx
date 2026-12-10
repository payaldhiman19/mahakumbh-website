
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { useEffect, useState } from "react";
// Parent animation
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

// Content animation
const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

// Image animation
const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut",
    },
  },
};

export default function AboutSection() {
  const [image, setImage] = useState("");

  useEffect(() => {
  const controller = new AbortController();

  const fetchImage = async () => {
    try {
      const response = await fetch("/api/admin/images?page=home", {
        cache: "no-store",
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch About section image");
      }

      const result = await response.json();

      if (Array.isArray(result.data)) {
        const media = result.data.find(
          (item: { slot: string }) => item.slot === "essence"
        );

        setImage(media?.imageUrl || "");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      console.error("Failed to fetch About section image:", error);
    }
  };

  fetchImage();

  return () => controller.abort();
}, []);
  return (
    <section className="bg-[#faf7f0] px-6 py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-12">
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative h-[380px] overflow-hidden rounded-sm md:h-[480px]"
        >
          {image && (
  <Image
    src={image}
    alt="The sacred Sangam in Prayagraj"
    fill
    className="object-cover"
    sizes="(max-width: 768px) 100vw, 50vw"
  />
)}
        </motion.div>

        {/* Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-xl"
        >

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mb-3 text-sm font-bold uppercase tracking-[0.15em] text-[#a94f2d]"
          >
            The Essence of Mahakumbh
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="font-sans text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#29251f] md:text-5xl lg:text-6xl"
          >
            A Sacred Gathering
            <br />
            Beyond Time
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-7 text-base text-gray-700 leading-8 text-[#786f63]"
          >
            Mahakumbh is a profound celebration of faith, spirituality
            and ancient Indian traditions. It brings together millions
            of pilgrims, saints and visitors in a shared journey of
            devotion and self-discovery.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-4 text-base text-gray-700 leading-8 text-[#786f63]"
          >
            At Nashik–Trimbakeshwar, the sacred banks of the
           Godavari River hold a special place in India{"'"}s
           spiritual heritage. As the upcoming Simhastha
           Kumbh Mela 2027 approaches, this holy region
           prepares to welcome devotees from across the country.
          </motion.p>

          {/* Link */}
          <motion.div variants={itemVariants}>
            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#a94f2d] pb-2 text-sm font-semibold text-[#a94f2d] transition-all duration-300 hover:gap-5"
            >
              Discover Our Heritage
              <span>→</span>
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
