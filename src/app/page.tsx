import Image from "next/image";
import Hero from "./components/home/Hero";
import AboutSection from "./components/home/AboutSection";
import EventsSection from "./components/home/EventsSection";
import ArticlesSection from "./components/home/ArticlesSection";
import DevoteesBeyondSection from "./components/home/Devoteesbeyond";
export default function Home() {
  return (
   <main>
      <Hero />
      <AboutSection />
      <EventsSection />
      <ArticlesSection />
      <DevoteesBeyondSection />
    </main>
  );
}
