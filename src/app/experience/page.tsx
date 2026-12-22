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
    <div className="v4-container py-10 md:py-16">
      <div className="max-w-5xl mx-auto">
        <Link href="/#work" className="v4-link mb-8">
          <ArrowLeft className="v4-link-icon" aria-hidden="true" focusable="false" /> Back to work
        </Link>
        <header className="mb-10 md:mb-14">
          <div className="v4-type mb-2">Professional experience · Gen Soft Co., Ltd.</div>
          <h1 className="v4-h1 mb-4">Enterprise ERP delivery</h1>
          <p className="v4-copy v4-hero-copy max-w-[65ch]">I turn complex financial requirements into usable, tested software for three savings cooperatives in Thailand.</p>
          <div className="mt-6 pt-5 border-t border-[#CFCDC6] grid gap-5 sm:grid-cols-2">
            <div><div className="v4-type mb-1">Role</div><p className="font-semibold text-[#191919]">UX/UI Designer &amp; Business Analyst</p></div>
            <div><div className="v4-type mb-1">Employment</div><p className="font-semibold text-[#191919]">Oct 2024 – Present · Bangkok</p></div>
          </div>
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
          <h2 id="progress-title" className="v4-h2 mb-3">27 of 30 days reached in validation</h2>
          <p className="v4-copy max-w-[65ch]">Historical transaction testing has reached day 27 of the planned 30-day cycle. I compare the migrated system’s transactions and reports against the legacy ERP. Validation is still in progress; the migrated system is not in production.</p>
          <p className="text-[14px] mt-4 text-[#52524E]">Client identities, records and screenshots are confidential.</p>
        </section>

        <section aria-labelledby="design-title" className="mb-12 md:mb-16">
          <h2 id="design-title" className="v4-h2 mb-3">Designing for complex financial workflows</h2>
          <p className="v4-copy max-w-[65ch]">I meet users to understand their tasks and financial rules, map business processes and user flows, and design the interface in Figma. I replace internal codes with understandable Thai guidance and clearer warnings, and refine reusable light and dark design tokens with accessibility in mind.</p>
          <aside className="mt-5 bg-[#EFEDE7] rounded-[12px] p-5 md:p-6" aria-labelledby="design-example">
            <div className="v4-type mb-2">Example from real work · Dec 2026</div>
            <h3 id="design-example" className="text-[19px] font-bold mb-2">Making a complex financial form easier to understand</h3>
            <p className="v4-copy max-w-[65ch] text-[16px] leading-[1.65]">A financial settings form exposed internal codes without explaining their consequences. I replaced them with plain Thai summaries, guidance and warnings for missing required settings. I use desktop and mobile checks, keyboard verification and automated tests to validate this kind of change.</p>
          </aside>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              ["Understand", "User requirements, activity and use case diagrams, business process flows."],
              ["Design", "User flows, Figma prototypes, clear labels, form states and accessible components."],
              ["Validate", "Test features, present in user acceptance testing (UAT), collect feedback and retest. Present assigned modules to the acceptance committee."],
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
              ["Protect quality", "Improve application security and design-system consistency; use rollback safeguards before UAT releases."],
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
