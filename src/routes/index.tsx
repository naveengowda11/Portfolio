import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Naveen Kumar B — Full-Stack Developer & Data Science Student" },
      {
        name: "description",
        content:
          "Portfolio of Naveen Kumar B — Computer Science (Data Science) student building scalable full-stack and AI-driven applications.",
      },
      { property: "og:title", content: "Naveen Kumar B — Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "Building scalable solutions with AI-driven systems and backend technologies.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
