
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";

type Article = {
  category: string;
  title: string;
  description: string;
  source: string;
  url: string;
};

const articles: Article[] = [
  {
    category: "Culture & Heritage",
    title: "Kumbh Mela: A Living Cultural Heritage",
    description:
      "Kumbh Mela brings together saints, pilgrims and visitors through centuries-old spiritual traditions. From sacred bathing rituals to the teachings of akhadas and ashrams, discover the living heritage that connects generations. Its cultural significance was recognised by UNESCO in 2017.",
    source: "Sangeet Natak Akademi",
    url: "https://indiaich-sna.in/kumbh-mela",
  },
  {
    category: "Explore Prayagraj",
    title: "Prayagraj: A City Shaped by History and Faith",
    description:
      "Known as Teerthraj, Prayagraj holds a special place in India's spiritual and historical landscape. Discover the significance of Triveni Sangam, the city's historic landmarks and its rich architectural and cultural legacy.",
    source: "Prayagraj District",
    url: "https://prayagraj.nic.in/history/",
  },
  {
    category: "Sacred Traditions",
    title: "Magh Mela: The Annual Gathering at Triveni Sangam",
    description:
      "Every year, pilgrims gather at Triveni Sangam during the month of Magh. Explore the tradition of holy bathing, spiritual practices and temporary pilgrim settlements that make Magh Mela an enduring part of Prayagraj's heritage.",
    source: "Prayagraj District",
    url: "https://prayagraj.nic.in/culture-heritage/",
  },
];

export default function ArticlesSection() {
  return (
    <section className="bg-[#faf7f0] px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#a94f2d]">
              The Mahakumbh Journal
            </div>

            <h2 className="font-serif font-bold text-4xl text-[#29251f] md:text-5xl">
              Stories Worth{" "}
              <span className="italic text-[#a94f2d]">Exploring</span>
            </h2>

            <p className="mt-4 max-w-xl text-gray-700 text-sm leading-7 text-[#786f63] md:text-base">
              Discover the history, culture and sacred traditions that
              continue to shape the spirit of Mahakumbh and Prayagraj.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#786f63]">
            <BookOpen size={17} />
            <span>Stories &amp; Articles</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <article
              key={article.title}
              className={`group relative flex min-h-[440px] flex-col overflow-hidden border p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#29251f]/10 md:p-8 ${
                index === 0
                  ? "border-[#d9c5a7] bg-[#faf7f0]"
                  : "border-[#e5dac9] bg-white/50"
              }`}
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-[#a94f2d]/10 transition-transform duration-700 group-hover:scale-125" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-[#a94f2d]/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a94f2d]">
                  {article.category}
                </span>
              </div>

              <div className="relative z-10 mt-12 flex-1">
                <div className="mb-5 h-px w-12 bg-[#a94f2d]/60 transition-all duration-500 group-hover:w-20" />

                <h3 className="font-serif text-2xl font-semibold leading-snug text-[#29251f] transition-colors duration-300 group-hover:text-[#a94f2d]">
                  {article.title}
                </h3>

                <p className="mt-5 text-sm text-gray-700 leading-7 text-[#786f63]">
                  {article.description}
                </p>
              </div>

              <div className="relative z-10 mt-9 border-t border-[#d9cbb8] pt-5">
                <p className="mb-5 text-xs text-[#786f63]">
                  Published reference · {article.source}
                </p>

                <Link
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.15em] text-[#a94f2d]"
                >
                  Read Article

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9cbb8] transition-all duration-300 group-hover:border-[#a94f2d] group-hover:bg-[#a94f2d] group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex items-center justify-center gap-4">
          <span className="h-px flex-1 bg-[#dfd3c1]" />
          <span className="font-serif text-sm italic text-[#a94f2d]">
            Discover the stories behind the tradition
          </span>
          <span className="h-px flex-1 bg-[#dfd3c1]" />
        </div>

      </div>
    </section>
  );
}
