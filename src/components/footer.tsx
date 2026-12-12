import Link from "next/link";
import { NAV_ITEMS, RESUME_PATH } from "@/lib/data";
import { asset } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="w-full bg-background pt-24 pb-14">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center gap-10 mb-24">
          <h2 className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-light tracking-[-0.03em] leading-none max-w-4xl">
            Let&apos;s build something <i className="font-light">worth the details.</i>
          </h2>
          <a 
            href="mailto:ramrith.rak@gmail.com"
            className="inline-block bg-foreground text-background px-10 py-5 rounded-md font-mono text-xs font-medium uppercase tracking-[0.2em] transition-all hover:bg-accent hover:text-background hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/20"
          >
            Get in Touch
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 border-t border-border pt-10 font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <span className="text-foreground font-serif text-xl normal-case tracking-tight font-light">Ramrith Rakpoun.</span>
            <nav className="flex items-center gap-8" aria-label="Footer Navigation">
              {NAV_ITEMS.map((item) => (
                <Link key={item.path} href={item.path} className="inline-flex min-h-6 items-center hover:text-accent transition-colors">
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-8">
            <a href="https://linkedin.com/in/ramrith-rak" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center hover:text-accent transition-colors">LinkedIn</a>
            <a href="https://github.com/ramrith-rak" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center hover:text-accent transition-colors">GitHub</a>
            <a href="https://fastwork.com/user/ramrith" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center hover:text-accent transition-colors">Fastwork</a>
            <a href={asset(RESUME_PATH)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center hover:text-accent transition-colors">Resume</a>
            <span>© 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
