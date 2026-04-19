import { Section } from "./Section";
import { GraduationCap } from "lucide-react";

export function Education() {
  return (
    <Section id="education" label="" title="Education">
      <div className="p-6 md:p-8 rounded-xl bg-gradient-card border border-border hover:border-primary/50 hover:shadow-elegant transition-smooth">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-primary/10 text-primary">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  ATME College of Engineering, Mysore
                </h3>
                <p className="text-muted-foreground mt-1">
                  B.E. in Computer Science (Data Science)
                </p>
              </div>
              <span className="font-mono text-xs px-3 py-1 rounded-md bg-primary/10 text-primary border border-primary/30">
                2024 – 2028
              </span>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">CGPA:</span>
              <span className="font-mono font-semibold text-gradient-primary text-lg">9.025</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
