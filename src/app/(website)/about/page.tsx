
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type Place = {
  name: string;
  sourcePath: string;
  description: string;
};

type ImageItem = {
  title: string;
  section: string;
  imageUrl: string;
  publicId: string;
  altText: string;
  sourcePath: string;
};

const places: Place[] = [
  {
    name: "Anand Bhavan",
    sourcePath: "places/anand-bhavan.jpg",
    description:
      "Explore India's freedom movement through this historic residence and museum.",
  },
  {
    name: "Bade Hanuman Ji",
    sourcePath: "places/hanuman-temple.jpg",
    description:
      "Visit the famous reclining Hanuman temple near the sacred Sangam.",
  },
  {
    name: "Khusro Bagh",
    sourcePath: "places/khusro-bagh.jpg",
    description:
      "Discover beautiful Mughal-era tombs surrounded by a historic garden.",
  },
  {
    name: "Allahabad Fort",
    sourcePath: "places/allahabad-fort.jpg",
    description:
      "Explore a historic fort overlooking the confluence of sacred rivers. Access to some areas is restricted.",
  },
];

export default function AboutPage() {
  const [images, setImages] = useState<ImageItem[]>([]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch("/api/admin/images");

        if (!response.ok) {
          throw new Error("Failed to fetch images");
        }

        const result = await response.json();
        setImages(result.data ?? []);
      } catch (error) {
        console.error("Error fetching About page images:", error);
      }
    };

    fetchImages();
  }, []);

  const getImage = (sourcePath: string) =>
    images.find((image) => image.sourcePath === sourcePath)?.imageUrl;

  return (
    <main className="overflow-hidden bg-[#faf7f1]">
      {/* Hero */}
      <section
        className="relative flex min-h-[480px] items-center bg-cover bg-center md:min-h-[680px]"
        style={{
          backgroundImage: getImage("events/amritsanan.jpg")
            ? `url('${getImage("events/amritsanan.jpg")}')`
            : "none",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#24130e]/90 via-[#24130e]/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#e9bb75] md:text-sm">
              Our Heritage &amp; Spirituality
            </p>

            <h1 className="font-serif text-5xl font-medium leading-[1.1] tracking-tight text-white drop-shadow-lg md:text-7xl">
              About Mahakumbh
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
              A timeless celebration of faith, spirituality and
              India&apos;s rich cultural heritage.
            </p>

            <div className="mt-10 flex items-center gap-3 text-sm font-medium text-[#f4d5a8]">
              <Sparkles size={17} />
              A journey through faith and tradition
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#a94f2d] via-[#e9bb75] to-transparent" />
      </section>

      {/* Introduction */}
      <section className="relative px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-4 -top-4 h-full w-full border border-[#c49a70]" />

            <div className="relative h-[380px] overflow-hidden md:h-[520px]">
              {getImage("places/trivenisangam.jpg") && (
                <Image
                  src={getImage("places/trivenisangam.jpg")!}
                  alt="The sacred Triveni Sangam in Prayagraj"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              )}
            </div>

            <div className="absolute -bottom-7 -right-3 bg-[#4b2921] px-7 py-5 shadow-xl md:-right-8">
              <p className="font-serif text-2xl font-medium text-[#f5dfbf]">
                The Sacred Sangam
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#d9b58c]">
                Prayagraj, India
              </p>
            </div>
          </div>

          <div className="lg:pl-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a94f2d] md:text-sm">
              The Essence of Mahakumbh
            </p>

            <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-[#35251f] md:text-5xl">
              A Gathering Beyond
              <br />
              Boundaries
            </h2>

            <div className="mt-7 h-[2px] w-16 bg-[#c49a70]" />

            <p className="mt-7 text-base leading-8 text-[#796b60]">
              Mahakumbh is one of the most significant spiritual
              gatherings in Hindu tradition. It brings together
              millions of pilgrims, saints, ascetics and visitors
              for sacred bathing, prayers and spiritual reflection.
            </p>

            <p className="mt-5 text-base leading-8 text-[#796b60]">
              More than a religious gathering, it is an expression
              of India&apos;s living traditions, where faith, culture
              and community come together along the banks of
              sacred rivers.
            </p>
          </div>
        </div>
      </section>

      {/* Origin and Story */}
      <section className="relative overflow-hidden bg-[#eee3d3] px-6 py-24 md:py-32">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border border-[#a45b38]/15" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-[#a45b38]/15" />

        <div className="relative mx-auto max-w-4xl text-center">
          <Sparkles className="mx-auto mb-6 text-[#a45b38]" size={28} />

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a45b38] md:text-sm">
            The Story Behind the Gathering
          </p>

          <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-[#35251f] md:text-6xl">
            The Legend of Amrit
          </h2>

          <div className="mx-auto mt-7 h-px w-20 bg-[#a45b38]/70" />

          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-[#796b60]">
            According to Hindu mythology, the origin of Kumbh
            Mela is connected to Samudra Manthan, the churning
            of the cosmic ocean by the Devas and Asuras to obtain
            Amrit, the nectar of immortality.
          </p>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-[#796b60]">
            Legend tells that drops of this nectar fell at four
            sacred locations: Prayagraj, Haridwar, Ujjain and
            Nashik. These places became important centres of
            pilgrimage and the tradition of Kumbh Mela.
          </p>
        </div>
      </section>

      {/* Significance of Prayagraj */}
      <section className="bg-[#f0e8dc] px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a94f2d] md:text-sm">
              The Sacred City
            </p>

            <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-[#35251f] md:text-5xl">
              Why Prayagraj
              <br />
              Holds Special Significance
            </h2>

            <div className="mt-7 h-[2px] w-16 bg-[#c49a70]" />

            <p className="mt-7 text-base leading-8 text-[#796b60]">
              Prayagraj is home to the Triveni Sangam, the sacred
              confluence of the Ganga and Yamuna rivers and the
              traditionally believed underground Saraswati.
            </p>

            <p className="mt-5 text-base leading-8 text-[#796b60]">
              In Hindu belief, this confluence is considered
              especially sacred. Pilgrims gather here to take
              a holy dip, offer prayers and seek spiritual
              purification.
            </p>
          </div>

          <div className="relative h-[380px] overflow-hidden md:h-[520px]">
            {getImage("places/dip.jpg") && (
              <Image
                src={getImage("places/dip.jpg")!}
                alt="Rivers meeting at Triveni Sangam"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            )}

            <div className="absolute bottom-0 left-0 bg-[#432820]/90 px-6 py-4">
              <p className="font-serif text-xl font-medium text-white">
                The Holy Triveni Sangam
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Saints and Akharas */}
      <section className="bg-[#faf7f1] px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="relative h-[400px] overflow-hidden md:h-[540px]">
            {getImage("gallery/sadhu.jpg") && (
              <Image
                src={getImage("gallery/sadhu.jpg")!}
                alt="Saints and spiritual leaders at Mahakumbh"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-700 hover:scale-105"
              />
            )}

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-7">
              <p className="font-serif text-2xl font-medium text-white">
                Guardians of Ancient Traditions
              </p>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a94f2d] md:text-sm">
              Spiritual Traditions
            </p>

            <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-[#35251f] md:text-5xl">
              Saints, Akharas
              <br />
              &amp; Sacred Traditions
            </h2>

            <div className="mt-7 h-[2px] w-16 bg-[#c49a70]" />

            <p className="mt-7 text-base leading-8 text-[#796b60]">
              Saints, Sadhus and spiritual leaders hold an important
              place in the traditions of Mahakumbh. They gather to
              share spiritual knowledge, participate in religious
              ceremonies and continue practices passed down through
              generations.
            </p>

            <p className="mt-5 text-base leading-8 text-[#796b60]">
              Akharas are traditional religious orders that represent
              different spiritual lineages. Their presence, processions
              and participation in sacred bathing ceremonies form
              an important part of the Mahakumbh experience.
            </p>

            <div className="mt-8 border-l-[3px] border-[#a94f2d] bg-[#f0e8dc] px-6 py-5">
              <h3 className="font-serif text-2xl font-medium text-[#35251f]">
                A Tradition of Spiritual Wisdom
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#796b60]">
                A gathering of spiritual teachers, seekers and
                devotees united by centuries of religious heritage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Prayagraj */}
      <section className="bg-[#f0e8dc] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a94f2d] md:text-sm">
              Discover The City
            </p>

            <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-[#35251f] md:text-5xl">
              Explore Prayagraj
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#796b60]">
              Beyond Mahakumbh, discover the sacred temples,
              historic landmarks and cultural heritage of Prayagraj.
            </p>
          </div>

          <div className="grid items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {places.map((place) => {
              const imageUrl = getImage(place.sourcePath);

              return (
                <Card
                  key={place.name}
                  className="group h-full gap-0 overflow-hidden rounded-none border-0 bg-[#faf7f1] py-0 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-[280px] shrink-0 overflow-hidden">
                    {imageUrl && (
                      <Image
                        src={imageUrl}
                        alt={place.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-70" />
                  </div>

                  <CardContent className="flex flex-1 flex-col border-b-2 border-transparent p-6 transition-colors duration-300 group-hover:border-[#a94f2d]">
                    <h3 className="font-serif text-2xl font-medium text-[#35251f] transition-colors group-hover:text-[#a94f2d]">
                      {place.name}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-[#796b60]">
                      {place.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
