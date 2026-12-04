
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";

type ImageItem = {
  sourcePath: string;
  imageUrl: string;
};

// Background animation
const backgroundVariants: Variants = {
  hidden: { scale: 1.08 },
  visible: {
    scale: 1,
    transition: {
      duration: 1.5,
      ease: "easeOut",
    },
  },
};

// Content animation
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

// Individual elements animation
const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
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

export default function Hero() {
  const [heroImage, setHeroImage] = useState("");

  useEffect(() => {
    const fetchHeroImage = async () => {
      try {
        const response = await fetch("/api/admin/images?section=hero");
        const result = await response.json();

        if (response.ok) {
          const image = (result.data || []).find(
            (item: ImageItem) =>
              item.sourcePath === "hero/heroimage.jpg"
          );

          if (image) {
            setHeroImage(image.imageUrl);
          }
        }
      } catch (error) {
        console.error("Failed to fetch hero image:", error);
      }
    };

    fetchHeroImage();
  }, []);

  return (
    <section className="relative flex min-h-[750px] items-center overflow-hidden">
      {/* Background Image */}
      <motion.div
        variants={backgroundVariants}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: heroImage ? `url("${heroImage}")` : "none",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Hero Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28"
      >
        <div className="max-w-3xl">
          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#e9bb75] md:text-sm"
          >
            The World's Largest Spiritual Gathering
          </motion.p>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-5xl font-medium leading-[1.1] tracking-tight text-white drop-shadow-lg md:text-7xl"
          >
            Where Faith
            <br />
            Meets Eternity
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-xl text-base leading-8 text-white drop-shadow-md md:text-lg"
          >
            Discover the timeless spiritual heritage, sacred traditions
            and extraordinary journey of Mahakumbh.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-full border border-white/80 bg-black/20 px-7 py-3.5 text-sm font-semibold !text-white transition-colors duration-300 hover:bg-white hover:!text-[#29251f]"
            >
              Start Booking
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
