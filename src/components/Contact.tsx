import { Section } from "./Section";
import { Mail, Phone, Github, Linkedin } from "lucide-react";

const items = [
  {
    icon: Mail,
    label: "Email",
    value: "naveenbgowda11@gmail.com",
    href: "mailto:naveenbgowda11@gmail.com",
  },
  { icon: Phone, label: "Phone", value: "+91 70222 04265", href: "tel:+917022204265" },
  {
    icon: Github,
    label: "GitHub",
    value: "naveengowda11",
    href: "https://github.com/naveengowda11",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "naveen-kumar-b",
    href: "https://www.linkedin.com/in/naveen-kumar-b-n41s17p",
  },
];

export function Contact() {
  return (
    <Section id="contact" label="" title="Get In Touch">
      <p className="text-lg text-muted-foreground mb-10 max-w-2xl">
        I'm open to internships, collaborations, and conversations about building great
        software. Drop a message — I'll get back to you.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        {items.map((it) => (
          <a
            key={it.label}
            href={it.href}
            target={it.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="group flex items-center gap-4 p-5 rounded-xl bg-gradient-card border border-border hover:border-primary hover:shadow-elegant hover:-translate-y-1 transition-smooth"
          >
            <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
              <it.icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-mono text-muted-foreground">{it.label}</p>
              <p className="text-sm font-medium text-foreground truncate">{it.value}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
