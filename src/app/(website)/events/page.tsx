"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  CalendarDays,
  MapPin,
  Waves,
  Users,
  Flag,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type ImageItem = {
  page: string;
  slot: string;
  imageUrl: string;
  altText?: string;
  mediaType?: "image" | "video";
};

type ImportantDate = {
  date: string;
  year: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

type Highlight = {
  location: string;
  title: string;
  subtitle: string;
  description: string;
  sourcePath: string;
};

// Cloudinary image optimization
function getOptimizedImageUrl(url: string) {
  if (
    !url.includes("res.cloudinary.com") ||
    !url.includes("/upload/")
  ) {
    return url;
  }

  const parts = url.split("/upload/");

  if (parts.length !== 2) return url;

  const firstSegment = parts[1].split("/")[0];

  const alreadyOptimized =
    firstSegment.includes(",") ||
    /^(w_|h_|c_|f_|q_|ar_|g_|dpr_|e_|fl_|t_)/.test(
      firstSegment
    );

  if (alreadyOptimized) return url;

  return `${parts[0]}/upload/f_auto,q_auto/${parts[1]}`;
}

// Reusable image/video component
function MediaDisplay({
  media,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: {
  media?: ImageItem;
  alt: string;
  className: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!media?.imageUrl) return null;

  if (media.mediaType === "video") {
    return (
      <video
        src={media.imageUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
        className={className}
      />
    );
  }

  return (
    <Image
      src={getOptimizedImageUrl(media.imageUrl)}
      alt={media.altText || alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}

const importantDates: ImportantDate[] = [
  {
    date: "31 OCT",
    year: "2026",
    title: "Dhwajarohan",
    description:
      "Flag hoisting ceremony marking the beginning of Simhastha.",
    icon: Flag,
  },
  {
    date: "15 JUN",
    year: "2027",
    title: "Main Mela Period Begins",
    description:
      "The major pilgrimage period officially begins.",
    icon: CalendarDays,
  },
  {
    date: "29 JUL",
    year: "2027",
    title: "Nagar Pradakshina",
    description:
      "Traditional procession around Nashik before the Amrut Snans.",
    icon: Users,
  },
  {
    date: "02 AUG",
    year: "2027",
    title: "First Amrut Snan",
    description:
      "The first major sacred bathing occasion at Nashik.",
    icon: Waves,
  },
  {
    date: "31 AUG",
    year: "2027",
    title: "Second Amrut Snan",
    description:
      "The second major bathing occasion of Simhastha.",
    icon: Waves,
  },
  {
    date: "11–12 SEP",
    year: "2027",
    title: "Third Amrut Snan",
    description:
      "11 September at Nashik and 12 September at Trimbakeshwar.",
    icon: Waves,
  },
  {
    date: "24 JUL",
    year: "2028",
    title: "Dhwajavatarana",
    description:
      "The flag-lowering ceremony marks the conclusion of Simhastha.",
    icon: Flag,
  },
];

const highlights: Highlight[] = [
  {
    location: "Nashik",
    title: "Nashik – Ramkund",
    subtitle: "Godavari River",
    description:
      "Ramtirth at Ramkund is one of the principal bathing locations during Simhastha. It is an important centre for Vaishnava akhada bathing traditions.",
    sourcePath: "ramkund",
  },
  {
    location: "Trimbakeshwar",
    title: "Trimbakeshwar",
    subtitle: "Kushavarta Tirth",
    description:
      "Located near the Trimbakeshwar Jyotirlinga, Kushavarta Tirth is the sacred bathing location associated with Shaiva akhada traditions.",
    sourcePath: "kushavarta",
  },
];

const viewportOnce = {
  once: true,
  margin: "-80px",
} as const;

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const slideInRightVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const staggeredCardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: index * 0.12,
    },
  }),
};

const timelineItemVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const timelineIconVariants: Variants = {
  hidden: { scale: 0.6, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.4 },
  },
};

const timelineCardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

type GoldTagProps = {
  children: React.ReactNode;
  className?: string;
};

function GoldTag({
  children,
  className = "",
}: GoldTagProps) {
  return (
    <Badge
      className={`rounded-none border-0 bg-[#d9a653] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#302015] ${className}`}
    >
      {children}
    </Badge>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-start text-left">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-[#a94f2d] md:text-sm">
        {eyebrow}
      </p>

      <h2 className="font-sans text-4xl font-bold leading-[1.08] tracking-tight text-[#29251f] md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-base font-medium leading-7 text-[#786f63]">
          {description}
        </p>
      )}
    </div>
  );
}

// Hero Section
function HeroSection({
  media,
}: {
  media?: ImageItem;
}) {
  return (
    <section className="relative flex min-h-[750px] items-center overflow-hidden bg-cover bg-center md:min-h-[790px]">
      <MediaDisplay
        media={media}
        alt="A large gathering of pilgrims at a Kumbh Mela"
        className="absolute inset-0 h-full w-full object-cover"
        sizes="100vw"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#29180f]/90 via-[#392317]/65 to-[#392317]/10" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-12 lg:px-20">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <GoldTag className="gap-2">
            <CalendarDays size={15} />
            Upcoming Kumbh Mela
          </GoldTag>

          <h1 className="mt-7 font-sans font-bold text-5xl leading-[1.1] text-white md:text-7xl">
            Nashik–Trimbakeshwar
            <span className="block text-[#efc47e]">
              Simhastha 2027
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/85 md:text-lg">
            A sacred gathering along the Godavari, bringing together pilgrims,
            saints and akhadas for one of India&apos;s most significant Kumbh
            traditions.
          </p>

          <div className="mt-8 flex flex-wrap gap-5 text-sm text-white/90">
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-[#efc47e]" />
              Nashik &amp; Trimbakeshwar
            </div>

            <div className="flex items-center gap-2">
              <CalendarDays size={18} className="text-[#efc47e]" />
              2026 – 2028
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Gathering Section
function GatheringSection({
  media,
}: {
  media?: ImageItem;
}) {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <SectionHeading
            eyebrow="The Next Kumbh"
            title="The Simhastha Gathering"
            description="The Nashik–Trimbakeshwar Simhastha takes place at two sacred locations along the Godavari River, with major bathing occasions in 2027."
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="group relative min-h-[480px] overflow-hidden rounded-2xl"
          >
            <MediaDisplay
              media={media}
              alt="A sacred river pilgrimage gathering"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(min-width: 1024px) 65vw, 100vw"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#21150e]/95 via-[#21150e]/35 to-transparent" />

            <div className="absolute left-6 top-6">
              <GoldTag>Simhastha Mahakumbh</GoldTag>
            </div>

            <div className="absolute bottom-0 p-7 text-white md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#efc47e]">
                Nashik – Trimbakeshwar
              </p>

              <h3 className="mt-3 font-serif font-bold text-4xl md:text-5xl">
                A Journey of Faith
              </h3>

              <p className="mt-4 max-w-lg text-sm font-bold leading-7 text-white/80">
                The Simhastha is traditionally held every twelve years when
                Jupiter enters Leo (Simha Rashi). The festival unfolds across
                Nashik and Trimbakeshwar.
              </p>

              <div className="mt-6 flex flex-wrap gap-5 text-sm">
                <div className="flex items-center gap-2">
                  <CalendarDays size={18} className="text-[#efc47e]" />
                  31 Oct 2026 – 24 Jul 2028
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-[#efc47e]" />
                  Maharashtra, India
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={slideInRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Card className="h-full justify-between gap-0 rounded-2xl border-0 bg-[#a94f2d] p-7 text-white shadow-none md:p-9">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#f0c783] text-[#493326]">
                  <CalendarDays size={18} className="text-white/80" />
                </div>

                <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#f0c783]">
                  Important Bathing Day
                </p>

                <h3 className="mt-3 font-bold font-serif text-3xl md:text-4xl">
                  First Amrut Snan
                </h3>

                <p className="mt-4 text-sm font-semibold leading-6 text-white/80">
                  The first major sacred bathing occasion of Simhastha,
                  observed on Somvati Amavasya.
                </p>
              </div>

              <div className="mt-12 border-t border-white/30 pt-7">
                <p className="font-serif text-7xl text-[#f0c783]">
                  02
                </p>
                <p className="mt-1 font-serif text-4xl">
                  August 2027
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm text-white/85">
                  <MapPin size={17} className="text-[#f0c783]" />
                  Nashik, Maharashtra
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

type DateItemProps = {
  item: ImportantDate;
  index: number;
};

function DateItem({
  item,
  index,
}: DateItemProps) {
  const Icon = item.icon;
  const isLeft = index % 2 === 0;

  return (
    <motion.li
      variants={timelineItemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative md:grid md:grid-cols-2 md:gap-20"
    >
      <motion.div
        variants={timelineIconVariants}
        className="absolute left-6 top-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-[#a94f2d] text-white ring-4 ring-[#f1eadd] md:left-1/2"
      >
        <Icon size={20} />
      </motion.div>

      <motion.div
        variants={timelineCardVariants}
        className={`ml-16 md:ml-0 ${
          isLeft
            ? "md:col-start-1 md:text-right"
            : "md:col-start-2"
        }`}
      >
        <Card className="group relative gap-0 overflow-hidden rounded-2xl border-[#e4d6bf] bg-[#faf7f0] py-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <CardContent className="relative p-6">
            <span
              aria-hidden
              className={`pointer-events-none absolute -top-2 font-serif text-7xl font-bold text-[#a94f2d]/10 ${
                isLeft
                  ? "right-4 md:left-4 md:right-auto"
                  : "right-4"
              }`}
            />

            <Badge className="rounded-full border-0 bg-[#f6e8d8] px-3 py-1 text-xs font-bold text-[#a94f2d] hover:bg-[#f6e8d8]">
              {item.date} · {item.year}
            </Badge>

            <h3 className="mt-3 font-serif font-bold text-xl text-[#70452f] md:text-2xl">
              {item.title}
            </h3>

            <p className="mt-2 text-sm font-semibold leading-6 text-[#786f63]">
              {item.description}
            </p>

            <div
              className={`mt-4 h-[2px] w-10 bg-[#c28b36] transition-all duration-300 group-hover:w-20 ${
                isLeft ? "md:ml-auto" : ""
              }`}
            />
          </CardContent>
        </Card>
      </motion.div>
    </motion.li>
  );
}

// Important Dates Section
function ImportantDatesSection() {
  const listRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 60%"],
  });

  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
  });

  return (
    <section className="bg-[#f1eadd] px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#a94f2d]">
            Mark Your Calendar
          </p>

          <h2 className="font-sans font-bold text-4xl text-[#70452f] md:text-5xl">
            Important Dates
          </h2>

          <div className="mx-auto mt-5 h-px w-24 bg-[#c28b36]" />

          <p className="mx-auto mt-5 max-w-md text-sm font-semibold leading-7 text-[#786f63]">
            Key ceremonies and bathing occasions scheduled throughout the
            Simhastha period.
          </p>
        </motion.div>

        <div ref={listRef} className="relative">
          <div className="absolute bottom-0 left-6 top-0 w-px -translate-x-1/2 bg-[#d9c9ad] md:left-1/2" />

          <motion.div
            style={{ scaleY: lineProgress }}
            className="absolute bottom-0 left-6 top-0 w-[2px] origin-top -translate-x-1/2 bg-gradient-to-b from-[#c28b36] to-[#a94f2d] md:left-1/2"
          />

          <ol className="space-y-10 md:space-y-14">
            {importantDates.map((item, index) => (
              <DateItem
                key={item.title}
                item={item}
                index={index}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

type LocationCardProps = {
  place: Highlight;
  index: number;
  media?: ImageItem;
};

function LocationCard({
  place,
  index,
  media,
}: LocationCardProps) {
  return (
    <motion.div
      variants={staggeredCardVariants}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <Card className="gap-0 overflow-hidden rounded-xl border-0 bg-[#f1eadd] py-0 shadow-none">
        <div className="relative h-[280px]">
          <MediaDisplay
            media={media}
            alt={place.title}
            className="absolute inset-0 h-full w-full object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />

          <div className="absolute left-5 top-5">
            <GoldTag className="tracking-wider">
              {place.location}
            </GoldTag>
          </div>
        </div>

        <CardContent className="p-7 md:p-9">
          <p className="text-xs font-bold uppercase tracking-widest text-[#a94f2d]">
            {place.subtitle}
          </p>

          <h3 className="mt-2 font-serif font-bold text-3xl">
            {place.title}
          </h3>

          <p className="mt-4 text-sm font-semibold leading-7 text-[#786f63]">
            {place.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Locations Section
function LocationsSection({
  getMedia,
}: {
  getMedia: (path: string) => ImageItem | undefined;
}) {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <SectionHeading
            eyebrow="Explore the Two Locations"
            title="Two Sacred Destinations"
            description="Simhastha has two principal bathing centres, each with its own religious traditions and sacred sites."
          />
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {highlights.map((place, index) => (
            <LocationCard
              key={place.title}
              place={place}
              index={index}
              media={getMedia(place.sourcePath)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Main Events Page
export default function EventsPage() {
  const [images, setImages] = useState<ImageItem[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchImages = async () => {
      try {
        const response = await fetch(
          "/api/admin/images?page=events",
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch Events page images");
        }

        const result = await response.json();

        setImages(
          Array.isArray(result.data) ? result.data : []
        );
      } catch (error) {
        if (
          error instanceof Error &&
          error.name === "AbortError"
        ) {
          return;
        }

        console.error("Failed to fetch images:", error);
      }
    };

    fetchImages();

    return () => {
      controller.abort();
    };
  }, []);

  // Create a lookup map for image slots.
  const imagesBySlot = useMemo(() => {
    const map = new Map<string, ImageItem>();

    images.forEach((image) => {
      if (image.page === "events" && !map.has(image.slot)) {
        map.set(image.slot, image);
      }
    });

    return map;
  }, [images]);

  const getMedia = (slot: string) =>
    imagesBySlot.get(slot);

  return (
    <main className="overflow-hidden bg-[#faf7f0] text-[#29251f]">
      <HeroSection media={getMedia("hero")} />

      <GatheringSection media={getMedia("gathering")} />

      <ImportantDatesSection />

      <LocationsSection getMedia={getMedia} />
    </main>
  );
}
