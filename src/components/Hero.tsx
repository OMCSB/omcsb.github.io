import { motion } from "framer-motion";
import { Download, MessageSquare } from "lucide-react";
import Particles from "./Particles";

const facts = [
  "Work in use at a private hospital",
  "Computer Science (Cybersecurity) degree",
  "Open to roles and projects",
];

export const Hero = () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden pt-24 pb-12"
    >
      {!reducedMotion && (
        // Invisible rather than hidden, so the canvas keeps its size when the theme changes.
        <div aria-hidden="true" className="absolute inset-0 invisible dark:visible opacity-40">
          <Particles
            particleColors={["#ffffff"]}
            particleCount={80}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
          />
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="container mx-auto px-6 max-w-5xl relative z-10"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">
          Software people can rely on.
        </h1>
        <p className="text-base sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          Full-stack developer. Healthcare software at CareDoct, client projects through RAG's Studio.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            type="button"
            onClick={scrollToContact}
            className="btn-hero-primary flex items-center justify-center gap-2 h-12"
          >
            <MessageSquare className="w-5 h-5" aria-hidden="true" />
            Discuss a project
          </button>
          <a
            href="/assets/CV_GarethGlendiuzY_2.pdf"
            download
            className="btn-hero-secondary flex items-center justify-center gap-2 h-12"
          >
            <Download className="w-5 h-5" aria-hidden="true" />
            Download CV
          </a>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 border-y border-border py-5 font-semibold">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
};
