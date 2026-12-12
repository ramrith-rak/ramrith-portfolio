import { asset } from "@/lib/utils";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";

const CTA_LABELS: Record<string, string> = {
  "01": "Read the Case Study",
  "02": "View the Case Study",
  "03": "Read the Thesis",
  "04": "Read the Case Study",
};

export default function Home() {
  return (
    <div className="container mx-auto px-6 md:px-12 py-28 md:py-36">
      <div className="max-w-7xl mx-auto">

        {/* Editorial Hero */}
        <header className="reveal-item mb-28 md:mb-40">
            <h1 className="font-serif text-[clamp(3.25rem,8vw,6rem)] font-light leading-[0.92] tracking-[-0.03em] mb-6 md:mb-8">
                Ramrith Rakpoun<br />
                <i className="font-light italic">UX/UI Designer.</i>
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-xl leading-relaxed">
                I turn complex business requirements into clear, usable digital experiences—from workflow and interface design to functional software built through agentic engineering. Based in Bangkok, working worldwide.
            </p>
        </header>

        {/* Vertical Asymmetric Project List */}
        <section className="space-y-28 md:space-y-44">
          {PROJECTS.filter(p => p.featured || PROJECTS.indexOf(p) < 3).map((project, index) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center no-underline text-inherit reveal-item"
              style={{ animationDelay: `${200 + index * 150}ms` }}
            >
              {/* Image Container */}
              <div className="md:col-span-7 aspect-[16/10] bg-[#F5F3F0] rounded-sm border border-border overflow-hidden relative shadow-sm transition-all duration-700 group-hover:shadow-[0_12px_36px_-8px_rgba(72,89,133,0.16)] group-hover:-translate-y-1">
                 <img
                   src={asset(project.thumbnail || project.image || "")}
                   alt={project.title}
                   className="absolute inset-0 w-full h-full p-6 md:p-10 object-contain transition-all duration-700"
                   loading={index === 0 ? "eager" : "lazy"}
                 />
              </div>

              {/* Info Container — consistent left-aligned F-pattern scan */}
              <div className="md:col-span-5 flex flex-col gap-5 text-left items-start">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
                    {project.tag}
                </span>
                <h2 className="font-serif text-4xl md:text-6xl font-light leading-[0.98] tracking-tight">
                    {project.title}
                </h2>
                <p className="text-base text-muted leading-relaxed max-w-md">
                    {project.description}
                </p>
                <div className="editorial-underline font-mono text-xs font-medium uppercase tracking-[0.16em] pb-1.5 w-fit">
                    {CTA_LABELS[project.id] || "View Case Study"}
                </div>
              </div>
            </Link>
          ))}
        </section>

      </div>
    </div>
  );
}
