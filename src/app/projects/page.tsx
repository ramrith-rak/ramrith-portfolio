import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { PROJECTS } from "@/lib/data";
import { asset } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Selected Case Studies",
  description: "Selected UX/UI design projects, case studies, and prototypes.",
};

export default function Projects() {
  return (
    <div className="v4-container py-12 md:py-16">
      <header className="max-w-3xl mb-14 md:mb-20">
        <div className="v4-type mb-2">Projects</div>
        <h1 className="v4-h1 mb-4">Selected Case Studies</h1>
        <p className="v4-copy v4-hero-copy">
          Work focused on making complex workflows clearer across web apps, mobile apps, and product websites.
        </p>
      </header>

      <section aria-label="Case study list">
        {PROJECTS.map((project, index) => (
          <article
            key={project.id}
            className={`v4-card ${index % 2 === 1 ? "v4-post" : ""}`}
          >
            <div className="v4-project-title">
              <div className="v4-type">
                {project.type}
              </div>
              <h2 className="v4-h3">{project.title}</h2>
            </div>
            <div className="v4-art">
              <img
                src={asset(project.thumbnail || project.image || "")}
                alt={project.title}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
            <div className="v4-details">
              <p className="v4-copy">{project.description}</p>
              <Link
                className="v4-link"
                href={`/projects/${project.id}`}
                aria-label={`Read case study for ${project.title}`}
              >
                Read case study <ArrowUpRight className="v4-link-icon" aria-hidden="true" focusable="false" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
