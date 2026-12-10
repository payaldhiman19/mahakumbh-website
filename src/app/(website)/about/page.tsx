"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

type Place = {
  name: string;
  imageTitle: string;
  description: string;
};

type ImageItem = {
  page: string;
  slot: string;
  imageUrl: string;
  altText?: string;
  mediaType?: "image" | "video";
};

// Existing Cloudinary transformations are preserved.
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

const IMAGE_TITLES = {
  hero: "hero",
  intro: "intro",
  godavari: "godavari",
  saints: "saints",
} as const;

const places: Place[] = [
  {
    name: "Ramkund",
    imageTitle: "place-ramkund",
    description:
      "The most sacred bathing ghat on the Godavari, where pilgrims take the holy dip during Kumbh.",
  },
  {
    name: "Kalaram Temple",
    imageTitle: "place-kalaram",
    description:
      "A well-known Panchavati temple dedicated to Lord Ram, famed for its black stone idol.",
  },
  {
    name: "Trimbakeshwar",
    imageTitle: "place-trimbakeshwar",
    description:
      "One of the twelve Jyotirlingas, set near the source of the Godavari at Brahmagiri.",
  },
  {
    name: "Pandavleni Caves",
    imageTitle: "place-pandavleni",
    description:
      "Ancient Buddhist caves carved into a hillside, with sweeping views over Nashik.",
  },
];

// Fade-up animation
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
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

// Stagger animation
const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

export default function AboutPage() {
  const [images, setImages] = useState<ImageItem[]>([]);

  // Fetch About page images
  useEffect(() => {
    const controller = new AbortController();

    const fetchImages = async () => {
      try {
        const response = await fetch(
          "/api/admin/images?page=about",
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch images");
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

        console.error(
          "Error fetching About page images:",
          error
        );
      }
    };

    fetchImages();

    return () => {
      controller.abort();
    };
  }, []);

  // Create a lookup map instead of repeatedly searching the images array.
  const imagesBySlot = useMemo(() => {
    const map = new Map<string, ImageItem>();

    images.forEach((image) => {
      if (image.page === "about" && !map.has(image.slot)) {
        map.set(image.slot, image);
      }
    });

    return map;
  }, [images]);

  const getMedia = (slot: string) =>
    imagesBySlot.get(slot);

  const heroMedia = getMedia(IMAGE_TITLES.hero);
  const introMedia = getMedia(IMAGE_TITLES.intro);
  const godavariMedia = getMedia(IMAGE_TITLES.godavari);
  const saintsMedia = getMedia(IMAGE_TITLES.saints);

  return (
    <main className="overflow-hidden bg-[#faf7f1]">
      {/* Hero */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden bg-cover bg-center md:min-h-[780px]">
        <MediaDisplay
          media={heroMedia}
          alt="About Simhastha Kumbh"
          className="absolute inset-0 h-full w-full object-cover"
          sizes="100vw"
          priority
        />

        {/* Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1b100b]/90 via-[#24130e]/65 to-black/20" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

        {/* Hero Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 md:px-10"
        >
          <div className="flex w-full max-w-3xl flex-col items-start text-left">
            {/* Subtitle */}
            <motion.div
              variants={fadeUp}
              className="mb-5 w-full text-left"
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f0c783] md:text-sm">
                Our Heritage & Spirituality
              </p>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={fadeUp}
              className="m-0 w-full text-left font-sans text-5xl font-bold leading-[1.08] tracking-[-0.035em] text-white drop-shadow-xl md:text-7xl"
            >
              About Simhastha
              <span className="block text-[#f0c783]">
                Kumbh
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mt-5 w-full max-w-xl text-left text-base font-medium leading-8 text-white/90 md:text-lg"
            >
              A timeless celebration of faith on the sacred banks
              of the Godavari, rooted in India{"'"}s rich cultural
              heritage and centuries-old spiritual traditions.
            </motion.p>
          </div>
        </motion.div>

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#a94f2d] via-[#e9bb75] to-transparent" />
      </section>

      {/* Introduction */}
      <section className="relative px-6 py-24 md:py-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2"
        >
          <motion.div
            variants={fadeUp}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -left-4 -top-4 h-full w-full border border-[#c49a70]" />

            <div className="relative h-[380px] overflow-hidden md:h-[520px]">
              <MediaDisplay
                media={introMedia}
                alt="Ramkund on the Godavari river in Nashik"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>

            <div className="absolute -bottom-7 -right-3 bg-[#4b2921] px-7 py-5 shadow-xl md:-right-8">
              <p className="font-serif text-2xl font-medium text-[#f5dfbf]">
                The Sacred Godavari
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#d9b58c]">
                Nashik, India
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="lg:pl-8">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#a94f2d] md:text-sm">
              The Essence of Simhastha Kumbh
            </p>

            <h2 className="font-serif font-bold text-4xl leading-tight tracking-tight text-[#35251f] md:text-5xl">
              A Gathering Beyond
              <br />
              Boundaries
            </h2>

            <div className="mt-7 h-[2px] w-16 bg-[#c49a70]" />

            <p className="mt-7 text-base text-gray-700 leading-8 text-[#796b60]">
              The Kumbh Mela at Nashik, known as the Simhastha Kumbh,
              is one of the most significant spiritual gatherings in
              Hindu tradition. It brings together lakhs of pilgrims,
              saints, ascetics and visitors for sacred bathing,
              prayers and spiritual reflection.
            </p>

            <p className="mt-5 text-gray-700 text-base leading-8 text-[#796b60]">
              More than a religious gathering, it is an expression
              of India{"'"}s living traditions, where faith, culture
              and community come together along the banks of the
              Godavari.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Origin and Story */}
      <section className="relative overflow-hidden bg-[#eee3d3] px-6 py-24 md:py-32">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border border-[#a45b38]/15" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-[#a45b38]/15" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <motion.div variants={fadeUp}></motion.div>

          <motion.p
            variants={fadeUp}
            className="mb-5 text-xs font-bold uppercase tracking-[0.15em] text-[#a45b38] md:text-sm"
          >
            The Story Behind the Gathering
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-sans text-4xl font-bold leading-tight tracking-tight text-[#35251f] md:text-6xl"
          >
            The Legend of Amrit
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="mx-auto mt-7 h-px w-20 bg-[#a45b38]/70"
          />

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-3xl text-base text-gray-700 leading-8 text-[#796b60]"
          >
            According to Hindu mythology, the origin of Kumbh
            Mela is connected to Samudra Manthan, the churning
            of the cosmic ocean by the Devas and Asuras to obtain
            Amrit, the nectar of immortality.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-3xl text-base text-gray-700 leading-8 text-[#796b60]"
          >
            Legend tells that drops of this nectar fell at four
            sacred locations: Prayagraj, Haridwar, Ujjain and
            Nashik. Nashik{"'"}s Kumbh is held when Jupiter enters
            Leo (Simha), which is why it is called the Simhastha.
          </motion.p>
        </motion.div>
      </section>

      {/* Significance of Nashik */}
      <section className="bg-[#f0e8dc] px-6 py-24 md:py-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2"
        >
          <motion.div variants={fadeUp}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#a94f2d] md:text-sm">
              The Sacred City
            </p>

            <h2 className="font-sans text-4xl font-bold leading-tight tracking-tight text-[#35251f] md:text-5xl">
              Why Nashik
              <br />
              Holds Special Significance
            </h2>

            <div className="mt-7 h-[2px] w-16 bg-[#c49a70]" />

            <p className="mt-7 text-gray-700 text-base leading-8 text-[#796b60]">
              Nashik stands on the Godavari, often called the Dakshin
              Ganga, the Ganga of the South. Trimbakeshwar, near the
              river{"'"}s source, shares in the Kumbh tradition and
              is home to one of the twelve Jyotirlingas.
            </p>

            <p className="mt-5 text-gray-700 text-base leading-8 text-[#796b60]">
              Panchavati and Ramkund are closely associated with
              Lord Ram{"'"}s time in exile. Pilgrims gather here to
              take a holy dip, offer prayers and seek spiritual
              purification.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="relative h-[380px] overflow-hidden md:h-[520px]"
          >
            <MediaDisplay
              media={godavariMedia}
              alt="Pilgrims bathing in the Godavari at Nashik"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />

            <div className="absolute bottom-0 left-0 bg-[#432820]/90 px-6 py-4">
              <p className="font-serif text-xl font-medium text-white">
                The Holy Godavari
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Saints and Akharas */}
      <section className="bg-[#faf7f1] px-6 py-24 md:py-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2"
        >
          <motion.div
            variants={fadeUp}
            className="relative h-[400px] overflow-hidden md:h-[540px]"
          >
            <MediaDisplay
              media={saintsMedia}
              alt="Saints and spiritual leaders at the Nashik Kumbh"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-7">
              <p className="font-serif text-2xl font-medium text-white">
                Guardians of Ancient Traditions
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#a94f2d] md:text-sm">
              Spiritual Traditions
            </p>

            <h2 className="font-sans text-4xl font-bold leading-tight tracking-tight text-[#35251f] md:text-5xl">
              Saints, Akharas
              <br />
              &amp; Sacred Traditions
            </h2>

            <div className="mt-7 h-[2px] w-16 bg-[#c49a70]" />

            <p className="mt-7 text-gray-700 text-base leading-8 text-[#796b60]">
              Saints, Sadhus and spiritual leaders hold an important
              place in the traditions of the Kumbh. They gather to
              share spiritual knowledge, participate in religious
              ceremonies and continue practices passed down through
              generations.
            </p>

            <p className="mt-5 text-gray-700 text-base leading-8 text-[#796b60]">
              Akharas are traditional religious orders that represent
              different spiritual lineages. Their processions and
              participation in the sacred bathing ceremonies form
              an important part of the Kumbh experience at Nashik
              and Trimbakeshwar.
            </p>

            <div className="mt-8 border-l-[3px] border-[#a94f2d] bg-[#f0e8dc] px-6 py-5">
              <h3 className="font-serif text-2xl font-medium text-[#35251f]">
                A Tradition of Spiritual Wisdom
              </h3>

              <p className="mt-3 text-sm text-gray-700 leading-6 text-[#796b60]">
                A gathering of spiritual teachers, seekers and
                devotees united by centuries of religious heritage.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Explore Nashik */}
      <section className="bg-[#f0e8dc] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-14"
          >
            <motion.p
              variants={fadeUp}
              className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#a94f2d] md:text-sm"
            >
              Discover The City
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-sans text-4xl font-bold leading-tight tracking-tight text-[#35251f] md:text-5xl"
            >
              Explore Nashik
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-xl text-gray-700 text-base leading-6 text-[#796b60]"
            >
              Beyond the Kumbh, discover the sacred temples,
              ancient caves and cultural heritage of Nashik.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {places.map((place) => {
              const media = getMedia(place.imageTitle);

              return (
                <motion.div
                  key={place.name}
                  variants={fadeUp}
                  className="h-full"
                >
                  <Card className="group h-full gap-0 overflow-hidden rounded-none border-0 bg-[#faf7f1] py-0 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                    <div className="relative h-[280px] shrink-0 overflow-hidden">
                      <MediaDisplay
                        media={media}
                        alt={place.name}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-70" />
                    </div>

                    <CardContent className="flex flex-1 flex-col border-b-2 border-transparent p-6 transition-colors duration-300 group-hover:border-[#a94f2d]">
                      <h3 className="font-serif text-2xl font-bold text-[#35251f] transition-colors group-hover:text-[#a94f2d]">
                        {place.name}
                      </h3>

                      <p className="mt-3 flex-1 text-sm text-gray-700 leading-6 text-[#796b60]">
                        {place.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
