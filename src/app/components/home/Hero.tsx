
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import Image from "next/image";

type ImageItem = {
  page: string;
  slot: string;
  imageUrl: string;
  mediaType?: "image" | "video";
};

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
const [heroMedia, setHeroMedia] = useState<ImageItem | null>(null);
useEffect(() => {
  const controller = new AbortController();
  const fetchHeroMedia = async () => {
    try {
      const response = await fetch("/api/admin/images?page=home", {
        cache: "no-store",
        signal:controller.signal,
      });
         if (!response.ok) {
        throw new Error("Failed to fetch hero media");
      }

      const result = await response.json();

     
      if (Array.isArray(result.data)) {
        const media = result.data.find(
          (item: ImageItem) => item.slot === "hero"
        );

        setHeroMedia(media || null);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }
      console.error("failed to fetch hero media :",error)
    }
  };

  fetchHeroMedia();
  return ()=>{
    controller.abort();
  }
}, []);

  return (
  <section className="relative flex min-h-[650px] items-center overflow-hidden bg-cover bg-center md:min-h-[780px]">
{/* Background Media */}
{heroMedia?.mediaType === "video" ? (
  <motion.video
    key={heroMedia.imageUrl}
    variants={backgroundVariants}
    initial="hidden"
    animate="visible"
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
    className="absolute inset-0 h-full w-full object-cover"
  >
    <source src={heroMedia.imageUrl} type="video/mp4" />
    Your browser does not support video.
  </motion.video>
) : heroMedia?.imageUrl ? (
  <motion.div
    variants={backgroundVariants}
    initial="hidden"
    animate="visible"
    className="absolute inset-0">
    <Image
      src={heroMedia.imageUrl}
      alt="Mahakumbh spiritual gathering"
      fill
      fetchPriority="high"
      sizes="100vw"
      className="object-cover object-center"
  />
</motion.div>
):null}
    <div className="absolute inset-0 bg-gradient-to-r from-[#1b100b]/90 via-[#24130e]/65 to-black/20" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

    {/* Hero Content */}
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 md:px-10"
    >
      <div className="flex max-w-3xl flex-col items-start text-left">

        {/* Subtitle */}
        <motion.div
          variants={itemVariants}
          className="mb-7 flex items-center gap-3"
        >

          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f0c783] md:text-sm">
            The World{"'"}s Largest Spiritual Gathering
          </p>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="font-sans text-5xl font-bold leading-[1.08] tracking-[-0.035em] text-white drop-shadow-xl md:text-7xl"
        >
          Where Faith
          <span className="mt-1 block text-[#f0c783]">
            Meets Eternity
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="mt-7 max-w-xl text-base font-medium leading-8 text-white/90 md:text-lg"
        >
          Discover the timeless spiritual heritage, sacred traditions
          and extraordinary journey of Mahakumbh.
        </motion.p>

        {/* Booking Button */}
        <motion.div
          variants={itemVariants}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/book"
        className="hidden items-center justify-center rounded-full border bg-[#a94f2d] px-7 py-3 text-sm font-semibold !text-white shadow-md transition-all duration-300 hover:border-[#873b25] hover:bg-[#873b25] hover:!text-white lg:inline-flex">
            Start Booking
          </Link>
        </motion.div>

        {/* Bottom Tagline */}
        <motion.div
          variants={itemVariants}
          className="mt-9 border-[#e9bb75] pl-4"
        >
        </motion.div>

      </div>
    </motion.div>
    </section>
  );
}
