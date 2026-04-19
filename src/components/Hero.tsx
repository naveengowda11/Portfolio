import { Button } from "@/components/ui/button";
import { Github, Linkedin, ArrowDown, Download } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden"
    >
      {/* Decorative glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-glow pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p className="font-mono text-sm text-primary mb-6 animate-fade-in">
          
        </p>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 animate-fade-up">
          <span className="text-gradient">Naveen Kumar B</span>
        </h1>

        <p className="text-lg md:text-2xl text-muted-foreground mb-4 animate-fade-up [animation-delay:100ms] opacity-0">
          Full-Stack Developer
          <span className="mx-3 text-primary">|</span>
          Data Science Student
        </p>

        <p className="text-base md:text-lg text-muted-foreground/80 max-w-2xl mx-auto mb-10 animate-fade-up [animation-delay:200ms] opacity-0">
          Building scalable solutions with AI-driven systems and backend technologies.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-up [animation-delay:300ms] opacity-0">
          <Button asChild size="lg" variant="hero">
            <a href="#projects">View Projects</a>
          </Button>
          <Button asChild size="lg" variant="outlineGlow">
            <a href="#contact">Contact Me</a>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <a href="/NaveenKumarB.pdf" download>
              <Download className="w-4 h-4 mr-2" /> Resume
            </a>
          </Button>
        </div>

        <div className="flex justify-center gap-5 animate-fade-up [animation-delay:400ms] opacity-0">
          <a
            href="https://github.com/naveengowda11"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full border border-border bg-card/50 hover:bg-primary/10 hover:border-primary text-muted-foreground hover:text-primary transition-smooth hover:-translate-y-1"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/naveen-kumar-b-n41s17p"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full border border-border bg-card/50 hover:bg-primary/10 hover:border-primary text-muted-foreground hover:text-primary transition-smooth hover:-translate-y-1"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

        <a
          href="#about"
          className="absolute bottom-[-4rem] left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-smooth animate-bounce"
          aria-label="Scroll down"
        >
          <ArrowDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
