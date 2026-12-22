import { ArrowRight, FileText } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ClickableImage } from "@/components/image-lightbox";
import { asset } from "@/lib/utils";
import { RESUME_PATH } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "UX/UI Designer and Business Analyst in Nonthaburi, experienced in enterprise ERP delivery and AI-assisted development.",
};

export default function About() {
  return (
    <div className="v4-container py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <header className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 mb-16 md:mb-24 items-center">
          <div className="md:col-span-5">
            <div className="bg-[#EFEDE7] p-4 rounded-[12px] shadow-[inset_0_0_0_1px_rgba(25,25,25,0.047)]">
              <ClickableImage
                src="/profile.jpg"
                alt="Ramrith Rakpoun"
                className="block w-full aspect-square object-cover object-[50%_25%] rounded-[6px]"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="v4-type mb-2">Nonthaburi (Bangkok Metropolitan Area)</div>
            <h1 className="v4-h1 mb-5">
              Hi, I&apos;m Ramrith.
            </h1>
            <p className="v4-copy v4-hero-copy mb-6">
              I am a UX/UI Designer and Business Analyst with over 2 years of experience in enterprise ERP. I started by understanding users, designing systems and working with developers. Today I also use AI coding agents to build and test software. I designed and launched Nuamo as an independent product.
            </p>
            <div className="v4-links">
              <a
                href={asset(RESUME_PATH)}
                aria-label="Open Resume PDF in a new tab"
                target="_blank"
                rel="noopener noreferrer"
                className="v4-link v4-primary"
              >
                View Resume <FileText className="v4-link-icon" aria-hidden="true" focusable="false" />
              </a>
              <Link
                href="/contact"
                className="v4-link"
              >
                Get in Touch <ArrowRight className="v4-link-icon" aria-hidden="true" focusable="false" />
              </Link>
            </div>
          </div>
        </header>

        {/* About Me */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-14 mb-16 md:mb-24 py-10 border-y border-[#CFCDC6]">
          <div className="md:col-span-4">
            <h2 className="v4-h2 text-[24px] md:text-[28px] text-[#191919]">
              About Me
            </h2>
          </div>
          <div className="md:col-span-8 space-y-5">
            <p className="v4-copy text-[16px] md:text-[18px] leading-[1.65] max-w-[65ch]">
              Good software starts with understanding the problem before touching the interface. I begin every project by listening — to clients, to users, and to the constraints most people skip — then design with those constraints as the foundation.
            </p>
            <p className="v4-copy text-[16px] md:text-[18px] leading-[1.65] max-w-[65ch]">
              My foundation is UX/UI and business analysis. I learned basic Python at university and am currently studying data science at DataRockie, where I am developing foundational R and SQL skills and a better understanding of databases. I use AI agents to implement software while remaining responsible for business rules, design decisions and the quality of the result.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-14 mb-16 md:mb-24">
          <div className="md:col-span-4">
            <h2 className="v4-h2">Professional experience</h2>
          </div>
          <div className="md:col-span-8">
            <p className="v4-copy text-[16px] md:text-[18px] leading-[1.65]">At Gen Soft, I work on enterprise financial software as a UX/UI Designer and Business Analyst, with growing responsibility for AI-assisted development and validation.</p>
            <Link href="/experience" className="v4-link mt-3">
              View ERP experience <ArrowRight className="v4-link-icon" aria-hidden="true" focusable="false" />
            </Link>
          </div>
        </section>

        {/* Skills */}
        <section className="space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-14">
            <div className="md:col-span-4">
              <div className="v4-type text-sm mb-1 tabular-nums">01</div>
              <h3 className="v4-h2 text-[22px] md:text-[26px] text-[#191919]">Discovery &amp; Analysis</h3>
            </div>
            <div className="md:col-span-8">
              <p className="v4-copy text-[16px] md:text-[18px] leading-[1.65] max-w-[65ch]">
                I talk directly with stakeholders and end users to turn messy business requirements into clear user flows, specs, and screen architectures before any pixels are drawn.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-14">
            <div className="md:col-span-4">
              <div className="v4-type text-sm mb-1 tabular-nums">02</div>
              <h3 className="v4-h2 text-[22px] md:text-[26px] text-[#191919]">UI &amp; Design Systems</h3>
            </div>
            <div className="md:col-span-8">
              <p className="v4-copy text-[16px] md:text-[18px] leading-[1.65] max-w-[65ch]">
                I build clean, consistent interfaces and reusable component libraries in Figma with readable contrast &amp; keyboard focus — so complex enterprise tools feel calm and effortless to use.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-14">
            <div className="md:col-span-4">
              <div className="v4-type text-sm mb-1 tabular-nums">03</div>
              <h3 className="v4-h2 text-[22px] md:text-[26px] text-[#191919]">AI-Assisted Development &amp; Testing</h3>
            </div>
            <div className="md:col-span-8">
              <p className="v4-copy text-[16px] md:text-[18px] leading-[1.65] max-w-[65ch]">
                I work with Claude Code, Codex and Antigravity on .NET Blazor, database workflows and reporting. I define QA checks, use Playwright and regression tests, inspect database results and compare financial behavior during client UAT.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
