import { Section } from "./Section";
import { GraduationCap, Code2, Sparkles } from "lucide-react";

export function About() {
  return (
    <Section id="about" label="" title="About Me">
      <div className="grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2 space-y-4 text-lg text-muted-foreground leading-relaxed">
          <p>
            I am a <span className="text-foreground font-medium">Computer Science (Data Science)</span> student
            with a CGPA of <span className="text-primary font-mono">9.02</span> and hands-on experience in
            full-stack development and data-driven applications.
          </p>
          <p>
            I enjoy building scalable systems and solving real-world problems using technology — from
            crafting RESTful APIs to integrating AI-driven workflows.
          </p>
        </div>

        <div className="space-y-3">
          {[
            { icon: GraduationCap, label: "CGPA", value: "9.025" },
            { icon: Code2, label: "Focus", value: "Full-Stack + AI" },
            { icon: Sparkles, label: "Stack", value: "Node · Python · SQL" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 p-4 rounded-lg bg-gradient-card border border-border hover:border-primary/50 transition-smooth"
            >
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono">{item.label}</p>
                <p className="text-sm font-medium text-foreground">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
