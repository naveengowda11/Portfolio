import { useEffect, useRef, useState, type ReactNode } from "react";

interface SectionProps {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, label, title, children, className = "" }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={`py-24 px-6 ${className}`}>
      <div
        className={`max-w-6xl mx-auto transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="mb-12">
          <p className="font-mono text-sm text-primary mb-2">{label}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gradient">{title}</h2>
          <div className="mt-4 h-px w-20 bg-gradient-primary" />
        </div>
        {children}
      </div>
    </section>
  );
}
