import { createFileRoute } from "@tanstack/react-router";

import { Starfield } from "@/components/cosmos/Starfield";
import { SolarSystem } from "@/components/cosmos/SolarSystem";
import { Welcome } from "@/components/cosmos/Welcome";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Hero } from "@/components/sections/Hero";
import { Interests } from "@/components/sections/Interests";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

const title = "Akhila Mohan Reddy — AI & ML Student Portfolio";
const description =
  "The personal universe of Akhila Mohan Reddy, a B.Tech Computer Science student specializing in AI & ML who loves technology, astronomy and discovery.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Starfield />
      <Welcome />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <SolarSystem />
        <Interests />
        <Projects />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
