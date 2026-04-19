import { Section } from "./Section";
import { Code, Wrench, Brain } from "lucide-react";

const groups = [
  {
    title: "Technical",
    icon: Code,
    items: ["JavaScript", "Node.js", "Express.js", "Python", "R", "C", "SQL"],
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "SQLite", "Pandas", "NumPy", "Bootstrap", "HTML", "CSS"],
  },
  {
    title: "Concepts",
    icon: Brain,
    items: ["Data Structures", "Operating Systems", "Backend Development"],
  },
];

export function Skills() {
  return (
    <Section id="skills" label="" title="Skills">
      <div className="grid md:grid-cols-3 gap-6">
        {groups.map((g) => (
          <div
            key={g.title}
            className="p-6 rounded-xl bg-gradient-card border border-border hover:border-primary/50 hover:shadow-elegant transition-smooth group"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-md bg-primary/10 text-primary group-hover:scale-110 transition-smooth">
                <g.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{g.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 text-xs font-mono rounded-md bg-secondary/60 text-foreground border border-border hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-smooth"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
