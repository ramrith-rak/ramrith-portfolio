import { asset } from "@/lib/utils";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selected Case Studies",
  description: "A rigorous exploration of digital frontiers, focusing on high-utility design engineering and human-centric logic.",
};

export default function Projects() {
  return (
    <div className="container mx-auto px-6 md:px-12 py-28 md:py-36 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto space-y-24 md:space-y-32">
        
        <header className="max-w-4xl space-y-6">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                Archive &amp; Selection
            </span>
            <h1 className="font-serif text-6xl md:text-8xl font-light leading-[0.9] tracking-tighter">
                Selected<br />
                <i className="font-light italic">Case Studies.</i>
            </h1>
            <p className="text-lg md:text-xl text-muted max-w-xl leading-relaxed">
                A rigorous exploration of digital frontiers, focusing on high-utility design engineering and human-centric logic.
            </p>
        </header>

        <section className="space-y-28 md:space-y-44">
          {PROJECTS.map((project) => (
            <Link 
              key={project.id}
              href={`/projects/${project.id}`}
              className="group grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start"
            >
              <div className="md:col-span-7 aspect-[16/10] bg-[#F5F3F0] rounded-sm border border-border overflow-hidden relative shadow-sm transition-all duration-700 group-hover:shadow-[0_12px_36px_-8px_rgba(72,89,133,0.16)] group-hover:-translate-y-1">
                 <img
                   src={asset(project.thumbnail || project.image || "")}
                   alt={project.title}
                   className="absolute inset-0 w-full h-full p-6 md:p-10 object-contain transition-all duration-700"
                   loading="lazy"
                 />
              </div>

              <div className="md:col-span-5 flex flex-col gap-5 pt-2 text-left items-start">
                <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">{project.tag}</span>
                    <span className="w-1.5 h-1.5 bg-accent/40 rounded-full" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">{project.type}</span>
                </div>
                <h2 className="font-serif text-4xl md:text-6xl font-light leading-[0.98] tracking-tighter">
                    {project.title}
                </h2>
                <p className="text-base text-muted leading-relaxed max-w-md">
                    {project.description}
                </p>
                <div className="editorial-underline font-mono text-xs font-medium uppercase tracking-[0.16em] pb-1.5 w-fit">
                    Explore Case Study
                </div>
              </div>
            </Link>
          ))}
        </section>

      </div>
    </div>
  );
}
