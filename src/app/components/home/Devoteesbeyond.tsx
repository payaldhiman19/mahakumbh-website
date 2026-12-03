"use client";

import {
  ArrowUpRight,
  Globe2,
  Users,
  CalendarDays,
  MapPin,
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
    description: "A remarkable gathering at the sacred Triveni Sangam.",
    icon: Users,
  },
  {
    value: "80+",
    label: "Countries Represented",
    description: "Visitors from across the world came together in faith.",
    icon: Globe2,
  },
  {
    value: "45",
    label: "Days of Celebration",
    description: "A continuous celebration of devotion and tradition.",
    icon: CalendarDays,
  },
];

// Google Maps embed (no API key needed)
const MAP_SRC =
  "https://www.google.com/maps?q=Triveni+Sangam+Prayagraj&z=12&output=embed";
const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Triveni+Sangam+Prayagraj";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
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
            unity and India&apos;s timeless spiritual heritage.
          </motion.p>
        </motion.div>

        {/* Stats + Map */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 lg:grid-cols-2"
        >
          {/* Stats (left) */}
          <div className="grid gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <motion.article
                  key={stat.label}
                  variants={itemVariants}
                  className="group flex items-center gap-5 border border-[#d9cbb8] bg-[#fbf9f4] px-6 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#a65335]/50 hover:shadow-[0_8px_25px_rgba(85,61,42,0.06)]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#d9cbb8] bg-[#f5eee3] text-[#a65335] transition-colors duration-300 group-hover:bg-[#a65335] group-hover:text-white">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3 className="font-serif text-3xl text-[#a65335] md:text-4xl">
                      {stat.value}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#49382c]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs leading-6 text-[#78695b]">
                      {stat.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Map (right) */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col border border-[#d9cbb8] bg-[#fbf9f4]"
          >
            <div className="flex items-center gap-2 border-b border-[#d9cbb8] px-5 py-4">
              <MapPin size={16} className="text-[#a65335]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#49382c]">
                Triveni Sangam, Prayagraj
              </p>
            </div>

            <iframe
              title="Triveni Sangam map"
              src={MAP_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-[320px] w-full flex-1 border-0 sepia-[0.3] saturate-[0.8]"
            />

            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 border-t border-[#d9cbb8] px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a65335] transition-colors hover:bg-[#a65335] hover:text-white"
            >
              View on Google Maps
              <ArrowUpRight size={14} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}





// "use client";

// import DottedMap from "dotted-map";
// import { motion } from "framer-motion";

// const stats = [
//   { value: "66 Cr+", label: "Pilgrim visits" },
//   { value: "80+", label: "Countries represented" },
//   { value: "45", label: "Days of celebration" },
// ];

// // Pins on the map: Prayagraj plus example places visitors came from
// const places = [
//   { lat: 25.43, lng: 81.88, main: true }, // Prayagraj
//   { lat: 51.5, lng: -0.12 }, // London
//   { lat: 40.71, lng: -74 }, // New York
//   { lat: 43.65, lng: -79.38 }, // Toronto
//   { lat: 25.2, lng: 55.27 }, // Dubai
//   { lat: 1.35, lng: 103.82 }, // Singapore
//   { lat: -33.87, lng: 151.21 }, // Sydney
//   { lat: -26.2, lng: 28.04 }, // Johannesburg
// ];

// // Build the dotted world map once
// const map = new DottedMap({ height: 50, grid: "diagonal" });
// const svg = map.getSVG({ radius: 0.25, color: "#cdb89f", shape: "circle", backgroundColor: "transparent" });
// const mapSrc = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

// // Convert lat/lng to a % position on the map image
// const pins = places.flatMap((p) => {
//   const pin = map.getPin({ lat: p.lat, lng: p.lng });
//   if (!pin) return [];
//   return [
//     {
//       ...p,
//       left: `${(pin.x / map.image.width) * 100}%`,
//       top: `${(pin.y / map.image.height) * 100}%`,
//     },
//   ];
// });

// export default function DevoteesBeyondSection() {
//   return (
//     <section className="bg-[#f8f5ed] px-6 py-20 md:px-12 md:py-24 lg:px-20">
//       <div className="mx-auto max-w-5xl">
//         {/* Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="mx-auto max-w-2xl text-center"
//         >
//           <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a65335]">
//             A Gathering Beyond Boundaries
//           </p>
//           <h2 className="font-serif text-3xl leading-tight text-[#49382c] md:text-5xl">
//             One Sacred Gathering.
//             <span className="mt-1 block italic text-[#a65335]">Millions of Stories.</span>
//           </h2>
//           <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#78695b]">
//             Mahakumbh 2025 brought people together from across India and the world, in an
//             extraordinary celebration of faith and unity.
//           </p>
//         </motion.div>

//         {/* Map */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="relative mx-auto mt-12 aspect-[99/50] w-full"
//         >
//           <img src={mapSrc} alt="World map" className="h-full w-full select-none" />

//           {pins.map((p, i) => (
//             <span
//               key={i}
//               className="absolute -translate-x-1/2 -translate-y-1/2"
//               style={{ left: p.left, top: p.top }}
//             >
//               <motion.span
//                 animate={{ scale: [1, 3], opacity: [0.6, 0] }}
//                 transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
//                 className="absolute inset-0 rounded-full bg-[#a65335]"
//               />
//               <span
//                 className={`relative block rounded-full bg-[#a65335] ${p.main ? "size-3.5" : "size-2"}`}
//               />
//             </span>
//           ))}
//         </motion.div>

//         {/* Stats */}
//         <div className="mt-12 grid gap-8 text-center sm:grid-cols-3">
//           {stats.map((s, i) => (
//             <motion.div
//               key={s.label}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: i * 0.15 }}
//             >
//               <p className="font-serif text-4xl text-[#a65335] md:text-5xl">{s.value}</p>
//               <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#49382c]">
//                 {s.label}
//               </p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }