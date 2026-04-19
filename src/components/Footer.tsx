export function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6 mt-12">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <p className="font-mono">
          © {new Date().getFullYear()} <span className="text-foreground">Naveen Kumar B</span>
        </p>
        <p className="font-mono text-xs"></p>
      </div>
    </footer>
  );
}
