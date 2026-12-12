import type { Metadata } from "next";
import { ClickableImage } from "@/components/image-lightbox";
import { asset } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: "UX/UI Designer from Thailand — bridging business goals and development through intentional design and AI-assisted engineering.",
};

export default function About() {
  return (
    <div className="container mx-auto px-6 md:px-12 py-32 md:py-48 animate-in fade-in duration-1000">
      <div className="max-w-6xl mx-auto">

        {/* Hero */}
        <header className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 mb-48 md:mb-72 items-center">
          <div className="md:col-span-5">
            <div className="aspect-square rounded-sm border border-border overflow-hidden relative shadow-sm">
              <ClickableImage
                src="/profile.jpg"
                alt="Ramrith Rakpoun"
                className="absolute inset-0 w-full h-full object-cover object-[50%_25%]"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <h1 className="font-serif text-6xl md:text-8xl font-light leading-[0.9] tracking-[-0.03em] mb-8">
              Hi, I&apos;m<br />
              <i className="font-light italic">Ramrith.</i>
            </h1>
            <p className="text-lg md:text-xl font-mono text-foreground/75 max-w-lg leading-relaxed">
              UX/UI Designer from Thailand with over 2 years of experience in enterprise ERP, financial software, and independent products. My foundation is design, and I work across the full product cycle — talking to clients, designing systems, building working features with agentic AI, testing with users, and shipping to production.
            </p>
            <div className="flex items-center gap-6 mt-10">
              <a
                href={asset("/resume.pdf")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-md text-xs font-bold uppercase tracking-[0.2em] transition-all hover:bg-accent hover:text-background hover:-translate-y-0.5"
              >
                Download Resume
              </a>
              <a
                href="/contact"
                className="inline-flex min-h-6 items-center text-[10px] font-bold uppercase tracking-[0.3em] text-muted hover:text-accent transition-colors"
              >
                Get in Touch →
              </a>
            </div>
          </div>
        </header>

        {/* About Me */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-32 md:mb-48">
          <div className="md:col-span-4">
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-6">
              About Me
            </h2>
          </div>
          <div className="md:col-span-8 space-y-6">
            <p className="text-base md:text-lg leading-relaxed text-foreground/80 font-mono">
              Good software starts with understanding the problem before touching the interface. I begin every project by listening — to clients, to users, and to the constraints most people skip — then design with those constraints as the foundation.
            </p>
            <p className="text-base md:text-lg leading-relaxed text-foreground/80 font-mono">
              I don&apos;t stop at static mockups. I think in systems and use agentic AI with engineering discipline — clear specs, automated checks, and hands-on UAT with real users — to turn designs into working software alongside developers.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="space-y-24 md:space-y-32">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <span className="font-serif text-7xl md:text-8xl font-light leading-none text-foreground/[0.06] select-none" aria-hidden="true">01</span>
              <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight mt-3">Discovery &amp; Analysis</h3>
            </div>
            <div className="md:col-span-8">
              <p className="text-base md:text-lg leading-relaxed text-foreground/80 font-mono">
                I talk directly with clients to gather requirements and map workflows in UML. Before any pixel is placed, I make sure the business logic is clear.
              </p>
            </div>
          </div>

          <hr className="border-t border-border" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <span className="font-serif text-7xl md:text-8xl font-light leading-none text-foreground/[0.06] select-none" aria-hidden="true">02</span>
              <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight mt-3">UX/UI &amp; Design Systems</h3>
            </div>
            <div className="md:col-span-8">
              <p className="text-base md:text-lg leading-relaxed text-foreground/80 font-mono">
                I design clear, accessible interfaces for enterprise web apps, mobile apps, and macOS tools — grounded in research, design tokens, and WCAG 2.2 standards.
              </p>
            </div>
          </div>

          <hr className="border-t border-border" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <span className="font-serif text-7xl md:text-8xl font-light leading-none text-foreground/[0.06] select-none" aria-hidden="true">03</span>
              <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight mt-3">AI-Assisted Build &amp; Delivery</h3>
            </div>
            <div className="md:col-span-8">
              <p className="text-base md:text-lg leading-relaxed text-foreground/80 font-mono">
                I partner with agentic AI using structured specs, design guardrails, and automated tests to ship real UI features (in .NET Blazor and modern web stacks), then validate them through on-site UAT before release.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
