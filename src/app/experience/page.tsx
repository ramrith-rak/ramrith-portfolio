import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Experience · Gen Soft",
  description: "Enterprise ERP design, business analysis, AI-assisted development and client validation for savings cooperatives in Thailand.",
};

const responsibilities = [
  ["Two Oracle-based ERP clients", "Develop assigned modules for two clients: debt tracking for both, plus document management, meetings and queue booking for one."],
  ["One PostgreSQL migration pilot", "Independently responsible for adapting the full ERP for a third cooperative from Oracle to PostgreSQL (Supabase) using AI coding agents."],
];

export default function Experience() {
  return (
    <div className="v4-container py-8 md:py-12">
      <div className="max-w-5xl mx-auto">
        <Link href="/#work" className="v4-link mb-6">
          <ArrowLeft className="v4-link-icon" aria-hidden="true" focusable="false" /> Back to work
        </Link>
        <header className="mb-10 md:mb-14">
          <div className="v4-type mb-2">Professional experience · Gen Soft Co., Ltd.</div>
          <h1 className="v4-h1 mb-4">Designing and building enterprise ERP</h1>
          <p className="v4-copy v4-hero-copy max-w-[65ch]">I combine UX/UI design, business analysis and AI-assisted development to deliver tested ERP software for savings cooperatives in Thailand.</p>
          <div className="mt-6 pt-5 border-t border-[#CFCDC6] grid gap-5 sm:grid-cols-2">
            <div><div className="v4-type mb-1">Role</div><p className="font-semibold text-[#191919]">UX/UI Designer &amp; Business Analyst</p></div>
            <div><div className="v4-type mb-1">Employment</div><p className="font-semibold text-[#191919]">Oct 2024 – Present · Bangkok</p></div>
          </div>
          <dl className="mt-5 pt-5 border-t border-[#CFCDC6] grid grid-cols-3 gap-3 sm:gap-6">
            <div className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm sm:text-[16px] font-medium text-[#52524E] break-words">ERP clients</dt>
              <dd className="text-[clamp(1.5rem,3.5vw,2.5rem)] leading-tight font-bold text-[#191919]">3</dd>
            </div>
            <div className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm sm:text-[16px] font-medium text-[#52524E] break-words">Full ERP migration pilot</dt>
              <dd className="text-[clamp(1.5rem,3.5vw,2.5rem)] leading-tight font-bold text-[#191919]">1</dd>
            </div>
            <div className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm sm:text-[16px] font-medium text-[#52524E] break-words">Migration test day</dt>
              <dd className="text-[clamp(1.5rem,3.5vw,2.5rem)] leading-tight font-bold text-[#191919]">27/30</dd>
            </div>
          </dl>
          <p className="text-sm text-[#52524E] mt-3">Migration validation in progress as of 22 Dec 2026.</p>
        </header>

        <section aria-labelledby="scope-title" className="mb-12 md:mb-16">
          <h2 id="scope-title" className="v4-h2 mb-3">My responsibilities</h2>
          <p className="v4-copy max-w-[65ch]">Projects follow formal client requirements (Terms of Reference, or TORs). I work directly with users from requirements gathering through design, development, testing and acceptance.</p>
          <div className="grid gap-4 md:grid-cols-2 mt-5">
            {responsibilities.map(([title, detail]) => (
              <article key={title} className="bg-[#EFEDE7] rounded-[12px] p-5 md:p-6">
                <h3 className="text-[19px] font-bold text-[#191919] mb-2">{title}</h3>
                <p className="v4-copy text-[16px] leading-[1.65]">{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="progress-title" className="mb-12 md:mb-16 border-l-2 border-[#191919] pl-4 md:pl-6">
          <div className="v4-type mb-2">Migration testing · 22 Dec 2026</div>
          <h2 id="progress-title" className="v4-h2 mb-3">How I validate the migration</h2>
          <p className="v4-copy max-w-[65ch]">I test the migrated system using historical transactions and compare its reports and balances against the legacy ERP. Validation is still in progress; the migrated system is not in production.</p>
          <p className="text-[14px] mt-4 text-[#52524E]">Client identities, records and screenshots are confidential.</p>
        </section>

        <section aria-labelledby="design-title" className="mb-12 md:mb-16">
          <h2 id="design-title" className="v4-h2 mb-3">Designing for complex financial workflows</h2>
          <p className="v4-copy max-w-[65ch]">I work directly with users to understand requirements and business rules, map system workflows, and design interfaces in Figma. I improve the design system and test the modules I am responsible for before presenting them to clients.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              ["Understand", "Gather user requirements and map business processes with activity diagrams, use case diagrams and user flows."],
              ["Design", "Create Figma designs and improve the design system for consistent interfaces."],
              ["Validate", "Test features, conduct user acceptance testing (UAT), refine based on feedback and retest. Present assigned modules to the acceptance committee."],
            ].map(([title, detail]) => (
              <div key={title} className="border-t border-[#CFCDC6] pt-4">
                <h3 className="text-[18px] font-bold mb-2">{title}</h3>
                <p className="v4-copy text-[16px] leading-[1.65]">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="ai-title" className="mb-12 md:mb-16">
          <h2 id="ai-title" className="v4-h2 mb-3">From design handoff to AI-assisted development</h2>
          <p className="v4-copy max-w-[65ch]">Earlier, I coordinated implementation with developers and tested features before client UAT. I now use AI coding agents to implement assigned Oracle modules and independently handle the PostgreSQL migration pilot, with responsibility for business rules, design and quality.</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {[
              ["Build and adapt", "Use AI agents to adapt .NET Blazor interfaces, backend logic and database workflows, and create reports in iReport."],
              ["Review and test", "Define specifications, assign separate AI development and QA roles, review changes and run Playwright and regression tests."],
              ["Protect quality", "Improve application security and design-system consistency."],
              ["Compare financial results", "Replay historical transactions, compare reports and balances with legacy records, diagnose discrepancies and retest."],
            ].map(([title, detail]) => (
              <div key={title} className="border-t border-[#CFCDC6] pt-4">
                <h3 className="text-[18px] font-bold mb-2">{title}</h3>
                <p className="v4-copy text-[16px] leading-[1.65]">{detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
