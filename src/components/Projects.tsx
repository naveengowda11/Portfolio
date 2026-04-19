import { Section } from "./Section";
import { Button } from "@/components/ui/button";
import { Github, Star, Check } from "lucide-react";

const features = [
  "Full-stack web application for personalized learning",
  "RESTful APIs built with Node.js and Express.js",
  "Adaptive quiz system based on user performance",
  "Secure authentication and user dashboard",
  "AI-based tutor integration",
  "SQLite database for persistent storage",
];

const stack = ["Node.js", "Express.js", "SQLite", "JavaScript", "AI Integration"];

export function Projects() {
  return (
    <Section id="projects" label="" title="Featured Project">
      <div className="relative p-8 md:p-10 rounded-2xl bg-gradient-card border border-border shadow-elegant overflow-hidden group">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-smooth" />

        <div className="relative">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="font-mono text-xs text-primary uppercase tracking-wider">Featured</span>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-gradient mb-3">
            AI-Driven Adaptive Learning & Exam Generator
          </h3>
          <p className="text-muted-foreground mb-6 max-w-3xl">
            A full-stack platform that personalizes learning paths and generates adaptive
            assessments using AI — combining solid backend engineering with intelligent tutoring.
          </p>

          <div className="grid md:grid-cols-2 gap-3 mb-7">
            {features.map((f) => (
              <div key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>{f}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-7">
            {stack.map((s) => (
              <span
                key={s}
                className="px-3 py-1 text-xs font-mono rounded-md bg-primary/10 text-primary border border-primary/30"
              >
                {s}
              </span>
            ))}
          </div>

          <Button asChild variant="hero">
            <a
              href="https://github.com/naveengowda11/SkillForge-AdaptiveLearningPlatform"
              target="_blank"
              rel="noreferrer"
            >
              <Github className="w-4 h-4 mr-2" /> View on GitHub
            </a>
          </Button>
        </div>
      </div>
    </Section>
  );
}
