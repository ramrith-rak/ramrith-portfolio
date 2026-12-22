import { CONTACT_LINKS } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start a Conversation",
  description:
    "Open for UX/UI design collaborations, product design projects, and consultation.",
};

export default function Contact() {
  return (
    <div className="v4-container py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        <header className="max-w-3xl mb-14 md:mb-20">
          <div className="v4-type mb-2">Contact</div>
          <h1 className="v4-h1 mb-4">
            Let&apos;s start a conversation.
          </h1>
          <p className="v4-copy v4-hero-copy">
            Open to UX/UI design, product design and AI-assisted development opportunities. Based in Nonthaburi (Bangkok Metropolitan Area).
          </p>
        </header>

        <section className="max-w-xl">
          {/* Contact Links */}
          <div>
            <div className="divide-y divide-[#CFCDC6] border-y border-[#CFCDC6]">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group flex items-center justify-between py-4 px-2 -mx-2 rounded-[6px] transition-colors hover:bg-[#EFEDE7]/70 min-h-[46px]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <link.icon
                      size={18}
                      strokeWidth={1.75}
                      className="text-[#52524E] shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#52524E]">
                        {link.name}
                      </div>
                      <div className="text-[16px] text-[#191919] font-medium break-words">
                        {link.value}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#52524E] shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

        </section>
      </div>
    </div>
  );
}
