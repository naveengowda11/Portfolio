import { Section } from "./Section";
import { Briefcase } from "lucide-react";

const points = [
  "Developed backend components using Java and Node.js",
  "Participated in code reviews and improved code quality",
  "Worked in an agile development environment",
];

export function Experience() {
  return (
    <Section id="experience" label="" title="Experience">
      <div className="relative pl-8 md:pl-12">
        <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
        <div className="absolute left-[-7px] top-2 w-3.5 h-3.5 rounded-full bg-primary shadow-glow" />

        <div className="p-6 md:p-8 rounded-xl bg-gradient-card border border-border hover:border-primary/50 transition-smooth">
          <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  Java Technology Stack Intern
                </h3>
                <p className="text-sm text-primary font-mono">Infosys Springboard</p>
              </div>
            </div>
          </div>

          <ul className="space-y-2 text-muted-foreground">
            {points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="text-primary mt-1.5 text-xs">▸</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
