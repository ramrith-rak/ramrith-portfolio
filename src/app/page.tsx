import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PROJECTS, RESUME_PATH } from "@/lib/data";
import { asset } from "@/lib/utils";

type HomeProjectMeta = {
  title: string;
  category: string;
  summary: string;
  image?: { src: string; alt: string };
  comparison?: {
    before: { src: string; alt: string; caption: string };
    after: { src: string; alt: string; caption: string };
  };
  ctaLabel: string;
  ctaAriaLabel?: string;
  secondaryLabel?: string;
};

const HOME_PROJECT_META: Record<string, HomeProjectMeta> = {
  "04": {
    title: "NUAMO",
    category: "macOS App & Web Product",
    summary: "I designed and built Nuamo, a Mac app that lets you share your whole screen without showing private chats.",
    image: {
      src: "/projects/04/web-hero.png",
      alt: "NUAMO website comparing a presenter’s private chat with the audience’s view",
    },
    ctaLabel: "Read case study",
    ctaAriaLabel: "Read case study for NUAMO",
    secondaryLabel: "Visit nuamoapp.com",
  },
  "01": {
    title: "Thailand Post",
    category: "Mobile app redesign",
    summary: "I added estimated delivery dates and a progress tracker so people could see when to expect a parcel.",
    comparison: {
      before: {
        src: "/projects/01/image-3.png",
        alt: "Original parcel tracking screens",
        caption: "Before",
      },
      after: {
        src: "/projects/01/hero.png",
        alt: "New parcel list with estimated dates and a progress tracker",
        caption: "After",
      },
    },
    ctaLabel: "Read case study",
    ctaAriaLabel: "Read case study for Thailand Post",
  },
  "02": {
    title: "HRM",
    category: "Web app prototype",
    summary: "I designed a draft option so employees could save receipts now and submit claims later.",
    image: {
      src: "/projects/02/expense-workflow.png",
      alt: "Expense claim form with saved drafts for review",
    },
    ctaLabel: "Read case study",
    ctaAriaLabel: "Read case study for HRM",
  },
};

export default function Home() {
  const featuredProjects = PROJECTS.filter((project) => project.id in HOME_PROJECT_META);

  return (
    <div className="v4-container">
      <header className="v4-hero">
        <div>
          <h1 className="v4-h1">Ramrith Rakpoun</h1>
          <div className="v4-role">UX/UI Designer</div>
        </div>
        <div>
          <p className="v4-copy v4-hero-copy">
            I design websites and apps that make complex tasks easier to follow.
          </p>
          <div className="v4-links">
            <a className="v4-link v4-primary" href="#work">
              View work <ArrowDown className="v4-link-icon" aria-hidden="true" focusable="false" />
            </a>
            <a
              className="v4-link"
              href={asset(RESUME_PATH)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume <ArrowDown className="v4-link-icon" aria-hidden="true" focusable="false" />
            </a>
          </div>
        </div>
      </header>

      <section id="work">
        <div className="v4-heading">
          <h2 className="v4-h2">Selected work</h2>
        </div>

        {featuredProjects.map((project, index) => {
          const meta = HOME_PROJECT_META[project.id];
          const isAlternated = index % 2 === 1;
          const externalHref = project.liveUrl || "https://nuamoapp.com/";

          return (
            <article
              key={project.id}
              className={`v4-card ${isAlternated ? "v4-post" : ""}`}
            >
              <div className="v4-project-title">
                <div className="v4-type">{meta.category}</div>
                <h3 className="v4-h3">{meta.title}</h3>
              </div>

              <div className="v4-art">
                {meta.comparison ? (
                  <>
                    <figure>
                      <img
                        src={asset(meta.comparison.before.src)}
                        alt={meta.comparison.before.alt}
                      />
                      <figcaption className="v4-figcaption">
                        {meta.comparison.before.caption}
                      </figcaption>
                    </figure>
                    <figure>
                      <img
                        src={asset(meta.comparison.after.src)}
                        alt={meta.comparison.after.alt}
                      />
                      <figcaption className="v4-figcaption">
                        {meta.comparison.after.caption}
                      </figcaption>
                    </figure>
                  </>
                ) : meta.image ? (
                  <img
                    src={asset(meta.image.src)}
                    alt={meta.image.alt}
                  />
                ) : null}
              </div>

              <div className="v4-details">
                <p className="v4-copy">{meta.summary}</p>
                {meta.secondaryLabel ? (
                  <div className="v4-links flex-wrap gap-x-6 gap-y-2 mt-3.5">
                    <Link
                      className="v4-link !mt-0"
                      aria-label={meta.ctaAriaLabel}
                      href={`/projects/${project.id}`}
                    >
                      {meta.ctaLabel} <ArrowUpRight className="v4-link-icon" aria-hidden="true" focusable="false" />
                    </Link>
                    <a className="v4-link !mt-0 text-[#52524E]" href={externalHref}>
                      {meta.secondaryLabel} <ArrowUpRight className="v4-link-icon" aria-hidden="true" focusable="false" />
                    </a>
                  </div>
                ) : (
                  <Link
                    className="v4-link"
                    aria-label={meta.ctaAriaLabel}
                    href={`/projects/${project.id}`}
                  >
                    {meta.ctaLabel} <ArrowUpRight className="v4-link-icon" aria-hidden="true" focusable="false" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
