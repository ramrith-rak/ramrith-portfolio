import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, CONTACT_LINKS } from "@/lib/data";
import { PROJECT_CONTENT } from "@/lib/projects";
import { SectionRenderer } from "@/components/projects/section-renderer";
import { ClickableImage } from "@/components/image-lightbox";
import { asset, basePath } from "@/lib/utils";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found" };
  const imageUrl = project.image ? `${basePath}${project.image}` : undefined;
  return {
    title: `${project.title} — ${project.tag}`,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${project.tag}`,
      description: project.description,
      ...(imageUrl && { images: [{ url: imageUrl, width: 1200, height: 630 }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${project.tag}`,
      description: project.description,
      ...(imageUrl && { images: [imageUrl] }),
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  const content = PROJECT_CONTENT[id];
  if (!project || !content) notFound();

  const emailLink = CONTACT_LINKS.find((l) => l.name === "Email")?.href ?? "mailto:ramrith.rak@gmail.com";

  return (
    <div className="container mx-auto px-6 md:px-12 py-28 md:py-36 animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto">
        {/* Back Link */}
        <Link
          href="/projects"
          className="group inline-flex min-h-6 items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted hover:text-accent transition-colors mb-14"
        >
          <ArrowLeft
            size={16}
            strokeWidth={1.5}
            className="transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Back to Projects
        </Link>

        {/* Project Hero */}
        <header className="mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {project.tag}
            </span>
            <span className="w-1.5 h-1.5 bg-accent/40 rounded-full" aria-hidden="true" />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
              {project.type}
            </span>
          </div>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-[7rem] font-light leading-[0.9] tracking-tighter mb-8 max-w-5xl">
            {project.title}
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl leading-relaxed">
            {project.description}
          </p>
        </header>

        {/* Project Visual */}
        {project.image ? (
          <div className="aspect-[16/9] bg-[#F5F3F0] rounded-sm border border-border overflow-hidden relative shadow-sm hover:shadow-[0_12px_36px_-8px_rgba(72,89,133,0.16)] hover:-translate-y-1 transition-all duration-700 mb-16 md:mb-24">
            <ClickableImage
              src={project.image}
              alt={project.title}
              className="absolute inset-0 w-full h-full p-8 md:p-12 object-contain transition-all duration-700"
            />
          </div>
        ) : null}

        {/* Action Links (PDF Download / Live Website) */}
        {(("asset" in project && project.asset) || project.liveUrl) && (
          <div className="mb-20 md:mb-28 flex flex-wrap items-center justify-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-foreground text-background px-9 py-4 rounded-md font-mono text-xs font-medium uppercase tracking-[0.18em] transition-all hover:bg-accent hover:text-background hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/20"
              >
                {project.liveLabel || "Visit Live Website"}
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
            {"asset" in project && project.asset && (
              <a
                href={asset(project.asset)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-foreground text-background px-9 py-4 rounded-md font-mono text-xs font-medium uppercase tracking-[0.18em] transition-all hover:bg-accent hover:text-background hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/20"
              >
                Download Full Thesis (PDF)
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        {/* Context Bar */}
        {(content.role || content.timeline || content.tools) && (
          <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-20 md:mb-28 py-10 border-y border-border">
            <div className="md:col-span-4">
              <h2 className="font-serif text-2xl md:text-3xl font-normal tracking-tight text-foreground">
                Context
              </h2>
            </div>
            <div className="md:col-span-8 flex flex-wrap gap-10">
              {content.role && (
                <div>
                  <div className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent mb-2">Role</div>
                  <div className="text-base text-foreground/85">{content.role}</div>
                </div>
              )}
              {content.timeline && (
                <div>
                  <div className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent mb-2">Timeline</div>
                  <div className="text-base text-foreground/85">{content.timeline}</div>
                </div>
              )}
              {content.tools && content.tools.length > 0 && (
                <div>
                  <div className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent mb-2">Tools</div>
                  <div className="text-base text-foreground/85">{content.tools.join(" · ")}</div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Rich Case Study Content */}
        <div className="space-y-24 md:space-y-32">
          {content.sections.map((section, i) => (
            <SectionRenderer key={i} section={section} />
          ))}
        </div>

        {/* Editorial CTA */}
        <div className="border-t border-border mt-24 pt-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
          <div>
            <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight">
              Interested in this work?
            </h2>
            <p className="text-base text-muted mt-3">
              Let&apos;s discuss how a similar approach could solve your design challenges.
            </p>
          </div>
          <a
            href={emailLink}
            className="group inline-flex items-center gap-3 bg-foreground text-background px-9 py-4 rounded-md font-mono text-xs font-medium uppercase tracking-[0.18em] transition-all hover:bg-accent hover:text-background hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/20"
          >
            Start a Conversation
            <ArrowUpRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
