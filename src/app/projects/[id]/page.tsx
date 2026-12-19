import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, CONTACT_LINKS } from "@/lib/data";
import { PROJECT_CONTENT } from "@/lib/projects";
import { SectionRenderer } from "@/components/projects/section-renderer";
import { ClickableImage } from "@/components/image-lightbox";
import { asset, basePath } from "@/lib/utils";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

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
  const currentIndex = PROJECTS.findIndex((p) => p.id === id);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : undefined;
  const content = PROJECT_CONTENT[id];
  if (!project || !content) notFound();

  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const emailLink = CONTACT_LINKS.find((l) => l.name === "Email")?.href ?? "mailto:ramrith.rak@gmail.com";

  return (
    <div className="v4-container py-10 md:py-16">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/projects"
          className="v4-link mb-10 md:mb-12"
        >
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          All projects
        </Link>

        {/* Project Hero */}
        <header className="mb-10 md:mb-14">
          <div className="v4-type mb-2">
            {project.type} · {project.tag}
          </div>
          <h1 className="v4-h1 mb-5 max-w-4xl">
            {project.title}
          </h1>
          <p className="v4-copy v4-hero-copy max-w-[60ch]">
            {project.description}
          </p>
        </header>

        {/* Project Visual */}
        {project.image ? (
          <div className="bg-[#EFEDE7] p-4 md:p-6 rounded-[12px] shadow-[inset_0_0_0_1px_rgba(25,25,25,0.047)] mb-10 md:mb-12">
            <ClickableImage
              src={project.image}
              alt={project.title}
              className="block w-full h-auto rounded-[4px] shadow-[0_6px_18px_rgba(25,25,25,0.082)]"
            />
          </div>
        ) : null}

        {/* Action Links */}
        {(("asset" in project && project.asset) || project.liveUrl) && (
          <div className="mb-12 md:mb-16 flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v4-link v4-primary"
              >
                {project.liveLabel || "Visit Live Website"}
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            )}
            {"asset" in project && project.asset && (
              <a
                href={asset(project.asset)}
                target="_blank"
                rel="noopener noreferrer"
                className="v4-link v4-primary"
              >
                Download Full Thesis (PDF)
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        {/* Context Bar */}
        {(content.role || content.timeline || content.tools) && (
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-14 mb-14 md:mb-20 py-8 border-y border-[#CFCDC6]">
            <div className="md:col-span-4">
              <h2 className="v4-h2 text-[22px] md:text-[26px] text-[#191919]">
                Context
              </h2>
            </div>
            <div className="md:col-span-8 flex flex-wrap gap-8 md:gap-12">
              {content.role && (
                <div>
                  <div className="v4-type text-sm mb-1">Role</div>
                  <div className="text-[16px] md:text-[17px] text-[#191919] font-medium">{content.role}</div>
                </div>
              )}
              {content.timeline && (
                <div>
                  <div className="v4-type text-sm mb-1">Timeline</div>
                  <div className="text-[16px] md:text-[17px] text-[#191919] font-medium">{content.timeline}</div>
                </div>
              )}
              {content.tools && content.tools.length > 0 && (
                <div>
                  <div className="v4-type text-sm mb-1">Tools</div>
                  <div className="text-[16px] md:text-[17px] text-[#191919] font-medium">{content.tools.join(" · ")}</div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Rich Case Study Content */}
        <div className="space-y-16 md:space-y-24">
          {content.sections.map((section, i) => (
            <SectionRenderer key={i} section={section} />
          ))}
        </div>

        {/* Next Project & Contact */}
        <div className="border-t border-[#CFCDC6] mt-20 pt-12 space-y-12">
          {nextProject && nextProject.id !== project.id && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#EFEDE7] p-6 md:p-8 rounded-[12px]">
              <div>
                <div className="v4-type text-sm mb-1">Next project</div>
                <h2 className="v4-h2 text-[22px] md:text-[28px] text-[#191919]">
                  {nextProject.title}
                </h2>
              </div>
              <Link
                href={`/projects/${nextProject.id}`}
                aria-label={`Read case study for ${nextProject.title}`}
                className="v4-link w-fit"
              >
                Read case study
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          )}

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h2 className="v4-h2 text-[24px] md:text-[32px] text-[#191919]">
                Interested in this work?
              </h2>
              <p className="v4-copy mt-2">
                Let&apos;s discuss how a similar approach could help with your product.
              </p>
            </div>
            <a href={emailLink} className="v4-link v4-primary shrink-0">
              Start a conversation
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
