"use client";

import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://linkedin.com/in/ramrith-rak" },
  { name: "GitHub", href: "https://github.com/ramrith-rak" },
  { name: "Fastwork", href: "https://fastwork.com/user/ramrith" },
] as const;

export function Footer() {
  const pathname = usePathname();
  if (pathname.replace(/\/$/, "") === "/contact") {
    return <footer className="v4-footer"><div className="v4-container text-[15px] text-[#52524E]">Ramrith Rakpoun · UX/UI Designer</div></footer>;
  }
  return (
    <footer id="contact" className="v4-footer">
      <div className="v4-container">
        <div className="v4-footer-inner">
          <h2 className="v4-h2 v4-footer-h2">Get in touch</h2>
          <a className="v4-link v4-footer-link" href="mailto:ramrith.rak@gmail.com">
            ramrith.rak@gmail.com <ArrowUpRight className="v4-link-icon" aria-hidden="true" focusable="false" />
          </a>
        </div>
        <div className="v4-footer-socials" aria-label="Social links">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              className="v4-link v4-footer-social-link"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.name} <ArrowUpRight className="v4-link-icon" aria-hidden="true" focusable="false" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
