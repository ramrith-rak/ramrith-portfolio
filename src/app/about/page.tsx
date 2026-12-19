import { ArrowDown, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ClickableImage } from "@/components/image-lightbox";
import { asset } from "@/lib/utils";
import { RESUME_PATH } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "UX/UI Designer based in Nonthaburi (Bangkok Metropolitan Area) — bridging business goals and development through clear design and AI-assisted engineering.",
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
              UX/UI Designer with over 2 years of experience in enterprise ERP, financial software, and independent products. My foundation is design, and I work across the full product cycle — talking to clients, designing systems, building working features with agentic AI, testing with users, working through design handoff and on-site UAT — and shipping independent products like NUAMO end-to-end.
            </p>
            <div className="v4-links">
              <a
                href={asset(RESUME_PATH)}
                target="_blank"
                rel="noopener noreferrer"
                className="v4-link v4-primary"
              >
                Download Resume <ArrowDown className="v4-link-icon" aria-hidden="true" focusable="false" />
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
              I don&apos;t stop at static mockups. I think in systems and use agentic AI with engineering discipline — clear specs, automated checks, and hands-on UAT with real users — to turn designs into working software alongside developers.
            </p>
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
              <h3 className="v4-h2 text-[22px] md:text-[26px] text-[#191919]">Agentic Engineering &amp; UAT</h3>
            </div>
            <div className="md:col-span-8">
              <p className="v4-copy text-[16px] md:text-[18px] leading-[1.65] max-w-[65ch]">
                I partner with agentic AI using structured specs, design guardrails, and automated tests to build UI prototypes and support implementation handoff (including .NET Blazor and modern web stacks), then validate flows through on-site UAT before release.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
